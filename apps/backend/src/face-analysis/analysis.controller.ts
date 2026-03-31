import { Controller, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { FaceAnalysisService } from './face-analysis.service';

@Controller('analysis')
@UseGuards(JwtAuthGuard)
export class AnalysisController {
  constructor(private readonly faceAnalysisService: FaceAnalysisService) {}

  @Post(':imageId')
  analyze(@Param('imageId') imageId: string) {
    return this.faceAnalysisService.analyzeImage(imageId);
  }
}
