import { Module } from '@nestjs/common';
import { AnalysisController } from './analysis.controller';
import { FaceAnalysisService } from './face-analysis.service';

@Module({
  controllers: [AnalysisController],
  providers: [FaceAnalysisService],
  exports: [FaceAnalysisService]
})
export class AnalysisModule {}
