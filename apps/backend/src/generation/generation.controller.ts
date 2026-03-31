import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateGenerationDto } from './dto/create-generation.dto';
import { GenerationService } from './generation.service';

@Controller('generations')
@UseGuards(JwtAuthGuard)
export class GenerationController {
  constructor(private readonly generationService: GenerationService) {}

  @Post()
  create(@CurrentUser() user: { userId: string }, @Body() dto: CreateGenerationDto) {
    return this.generationService.createJob(user.userId, dto);
  }

  @Get(':jobId')
  getJob(@CurrentUser() user: { userId: string }, @Param('jobId') jobId: string) {
    return this.generationService.getJob(jobId, user.userId);
  }

  @Get(':jobId/summary')
  getSummary(@CurrentUser() user: { userId: string }, @Param('jobId') jobId: string) {
    return this.generationService.buildSummary(jobId, user.userId);
  }

  @Post(':jobId/save')
  savePlan(
    @CurrentUser() user: { userId: string },
    @Param('jobId') jobId: string,
    @Body() body: { title?: string }
  ) {
    return this.generationService.savePlan(jobId, user.userId, body.title ?? '我的美学沟通草案');
  }
}
