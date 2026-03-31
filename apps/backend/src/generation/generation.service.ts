import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PromptBuildInput } from '@aesthetic-mirror/shared';
import { PrismaService } from '../prisma/prisma.service';
import { PromptBuilderService } from '../prompt/prompt-builder.service';
import { ProviderRegistryService } from '../providers/provider-registry.service';
import { LocalStorageService } from '../storage/storage.service';
import { CreateGenerationDto } from './dto/create-generation.dto';

@Injectable()
export class GenerationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly promptBuilder: PromptBuilderService,
    private readonly providerRegistry: ProviderRegistryService,
    private readonly storageService: LocalStorageService,
    private readonly configService: ConfigService
  ) {}

  async createJob(userId: string, dto: CreateGenerationDto) {
    const image = await this.prisma.uploadedImage.findFirst({ where: { id: dto.imageId, userId } });
    if (!image) {
      throw new NotFoundException('图片不存在');
    }

    const promptInput: PromptBuildInput = {
      projects: dto.projects,
      stylePresetId: dto.stylePresetId,
      mode: dto.mode,
      userNote: dto.userNote
    };
    const prompt = this.promptBuilder.build(promptInput);

    const snapshot = await this.prisma.promptSnapshot.create({
      data: {
        version: prompt.version,
        prompt: prompt.prompt,
        negativePrompt: prompt.negativePrompt,
        safetyPrompt: prompt.safetyPrompt,
        metadataJson: JSON.stringify(prompt.metadata)
      }
    });

    const provider = this.providerRegistry.getActiveProvider();
    const job = await this.prisma.generationJob.create({
      data: {
        userId,
        imageId: dto.imageId,
        promptSnapshotId: snapshot.id,
        provider: provider.name,
        mode: dto.mode === 'fun' ? 'FUN' : 'CONSULTATION',
        status: 'QUEUED',
        progress: 4,
        selectedProjects: {
          create: dto.projects.map((project) => ({
            projectId: project.projectId,
            intensity: project.intensity,
            naturalness: project.naturalness,
            styleDirection: project.styleDirection,
            note: project.note
          }))
        }
      },
      include: {
        selectedProjects: true
      }
    });

    setTimeout(() => {
      void this.processJob(job.id);
    }, 200);

    return job;
  }

  async processJob(jobId: string) {
    const job = await this.prisma.generationJob.findUniqueOrThrow({
      where: { id: jobId },
      include: { image: true, selectedProjects: true, promptSnapshot: true }
    });

    await this.prisma.generationJob.update({
      where: { id: jobId },
      data: { status: 'PROCESSING', progress: 20 }
    });

    const provider = this.providerRegistry.getActiveProvider();
    const imageBuffer = await this.storageService.readBuffer(job.image.storageKey);
    const retryCount = this.configService.get<number>('GENERATION_RETRY_COUNT') ?? 2;
    const retryDelay = this.configService.get<number>('GENERATION_RETRY_DELAY_MS') ?? 1200;

    for (let attempt = 0; attempt <= retryCount; attempt += 1) {
      try {
        const result = await provider.generatePreview({
          imageBuffer,
          imageMimeType: job.image.mimeType,
          selectedProjects: job.selectedProjects.map((item) => ({
            projectId: item.projectId,
            intensity: item.intensity as 'light' | 'medium' | 'strong',
            naturalness: item.naturalness,
            styleDirection: item.styleDirection ?? undefined,
            note: item.note ?? undefined
          })),
          prompt: {
            version: job.promptSnapshot.version,
            prompt: job.promptSnapshot.prompt,
            negativePrompt: job.promptSnapshot.negativePrompt,
            safetyPrompt: job.promptSnapshot.safetyPrompt,
            metadata: JSON.parse(job.promptSnapshot.metadataJson)
          },
          mode: job.mode === 'FUN' ? 'fun' : 'consultation'
        });

        const normalized = provider.normalizeResult(result);
        const extension = normalized.mimeType.split('/')[1] || 'jpg';
        const saved = await this.storageService.saveBuffer(normalized.buffer, extension);

        await this.prisma.previewResult.create({
          data: {
            jobId,
            imageUrl: saved.publicUrl,
            thumbnailUrl: saved.publicUrl,
            compareCardUrl: saved.publicUrl,
            metadataJson: JSON.stringify(normalized.metadata),
            watermarkEnabled: this.configService.get<boolean>('FEATURE_WATERMARK') ?? true
          }
        });

        await this.prisma.generationJob.update({
          where: { id: jobId },
          data: {
            status: 'SUCCEEDED',
            progress: 100,
            completedAt: new Date()
          }
        });
        return;
      } catch (error) {
        if (attempt < retryCount) {
          await this.prisma.generationJob.update({
            where: { id: jobId },
            data: { retryCount: attempt + 1, progress: 45 + attempt * 10 }
          });
          await new Promise((resolve) => setTimeout(resolve, retryDelay));
          continue;
        }

        await this.prisma.generationJob.update({
          where: { id: jobId },
          data: {
            status: 'FAILED',
            errorMessage: error instanceof Error ? error.message : '生成失败',
            progress: 100
          }
        });
      }
    }
  }

  async getJob(jobId: string, userId: string) {
    return this.prisma.generationJob.findFirst({
      where: { id: jobId, userId },
      include: {
        image: true,
        selectedProjects: true,
        promptSnapshot: true,
        previewResults: true
      }
    });
  }

  async buildSummary(jobId: string, userId: string) {
    const job = await this.getJob(jobId, userId);
    if (!job) {
      throw new NotFoundException('任务不存在');
    }

    const goals = job.selectedProjects.map((item) => item.projectId).join('、');
    const summary = {
      selectedGoals: goals,
      visibleChangeSummary: `本次预览聚焦于 ${goals}，整体方向偏向${job.mode === 'FUN' ? '趣味分享' : '咨询沟通'}场景下的自然精修。`,
      styleKeywords: JSON.parse(job.promptSnapshot.metadataJson).stylePreset?.label ?? '自然焕颜',
      consultationSuggestions: '建议面诊时与持证医生沟通希望保留的个人特征、可接受的变化强度，以及对自然度的偏好。',
      riskReminder: '不同基础条件、设备、拍摄角度与治疗方案都会影响真实结果，AI 图像不能替代线下面诊评估。',
      disclaimer: '仅供视觉参考，不构成医疗建议或疗效承诺。'
    };

    return summary;
  }

  async savePlan(jobId: string, userId: string, title: string) {
    const summary = await this.buildSummary(jobId, userId);
    return this.prisma.savedPlan.create({
      data: {
        userId,
        title,
        summary: summary.visibleChangeSummary,
        selectedGoals: summary.selectedGoals,
        communicationTips: summary.consultationSuggestions,
        disclaimer: summary.disclaimer
      }
    });
  }
}
