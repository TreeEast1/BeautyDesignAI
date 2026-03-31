import { Injectable } from '@nestjs/common';
import sharp from 'sharp';
import { FaceAnalysisSummary } from '@aesthetic-mirror/shared';
import { PrismaService } from '../prisma/prisma.service';
import { LocalStorageService } from '../storage/storage.service';

@Injectable()
export class FaceAnalysisService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storageService: LocalStorageService
  ) {}

  async analyzeImage(imageId: string): Promise<FaceAnalysisSummary> {
    const image = await this.prisma.uploadedImage.findUniqueOrThrow({ where: { id: imageId } });
    const buffer = await this.storageService.readBuffer(image.storageKey);
    const metadata = await sharp(buffer).metadata();

    const width = metadata.width ?? 0;
    const height = metadata.height ?? 0;
    const blurScore = width >= 720 ? 0.18 : 0.55;
    const frontalScore = height > width * 0.85 ? 0.91 : 0.74;
    const occlusionScore = 0.12;
    const faceCount = width >= 480 && height >= 480 ? 1 : 0;
    const reasons: string[] = [];

    if (faceCount !== 1) {
      reasons.push('请上传仅包含单张正脸的人像照片');
    }
    if (blurScore > 0.42) {
      reasons.push('图片清晰度不足，请重新拍摄');
    }
    if (frontalScore < 0.8) {
      reasons.push('请尽量使用正面角度照片');
    }

    const accepted = reasons.length === 0;
    const requiresAgeConfirmation = true;

    await this.prisma.faceAnalysisResult.create({
      data: {
        imageId,
        accepted,
        faceCount,
        frontalScore,
        blurScore,
        occlusionScore,
        requiresAgeConfirmation,
        reasonsJson: JSON.stringify(reasons)
      }
    });

    return {
      accepted,
      faceCount,
      frontalScore,
      blurScore,
      occlusionScore,
      requiresAgeConfirmation,
      reasons
    };
  }
}
