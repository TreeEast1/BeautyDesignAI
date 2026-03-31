import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        consents: { orderBy: { createdAt: 'desc' } },
        plans: { orderBy: { createdAt: 'desc' } },
        jobs: {
          orderBy: { createdAt: 'desc' },
          include: {
            previewResults: true,
            selectedProjects: true
          }
        }
      }
    });

    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    return user;
  }

  async grantConsent(userId: string, consentType: 'FACE_PROCESSING' | 'PRIVACY_POLICY' | 'TERMS' | 'DISCLAIMER', version: string) {
    return this.prisma.consentRecord.create({
      data: {
        userId,
        consentType,
        accepted: true,
        version
      }
    });
  }

  async deleteMyData(userId: string) {
    await this.prisma.deleteRequest.create({
      data: {
        userId,
        note: 'User requested self-service deletion'
      }
    });

    await this.prisma.previewResult.deleteMany({
      where: {
        job: {
          userId
        }
      }
    });
    await this.prisma.selectedProject.deleteMany({
      where: {
        job: {
          userId
        }
      }
    });
    await this.prisma.generationJob.deleteMany({ where: { userId } });
    await this.prisma.faceAnalysisResult.deleteMany({
      where: {
        image: { userId }
      }
    });
    await this.prisma.uploadedImage.deleteMany({ where: { userId } });
    await this.prisma.savedPlan.deleteMany({ where: { userId } });
    await this.prisma.consentRecord.deleteMany({ where: { userId } });
    await this.prisma.user.delete({ where: { id: userId } });

    return { success: true };
  }
}
