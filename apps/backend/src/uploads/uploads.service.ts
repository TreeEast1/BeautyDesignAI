import { BadRequestException, Injectable } from '@nestjs/common';
import sharp from 'sharp';
import { PrismaService } from '../prisma/prisma.service';
import { LocalStorageService } from '../storage/storage.service';

@Injectable()
export class UploadsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storageService: LocalStorageService
  ) {}

  async create(userId: string, file: Express.Multer.File) {
    if (!file.mimetype.startsWith('image/')) {
      throw new BadRequestException('仅支持图片上传');
    }

    const metadata = await sharp(file.buffer).metadata();
    const extension = file.mimetype.split('/')[1] || 'jpg';
    const stored = await this.storageService.saveBuffer(file.buffer, extension);

    return this.prisma.uploadedImage.create({
      data: {
        userId,
        storageKey: stored.key,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        width: metadata.width ?? 0,
        height: metadata.height ?? 0
      }
    });
  }
}
