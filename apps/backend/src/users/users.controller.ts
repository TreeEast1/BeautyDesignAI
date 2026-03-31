import { Body, Controller, Delete, Get, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UsersService } from './users.service';

@Controller('me')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  profile(@CurrentUser() user: { userId: string }) {
    return this.usersService.getProfile(user.userId);
  }

  @Post('consents')
  consent(
    @CurrentUser() user: { userId: string },
    @Body() body: { consentType: 'FACE_PROCESSING' | 'PRIVACY_POLICY' | 'TERMS' | 'DISCLAIMER'; version: string }
  ) {
    return this.usersService.grantConsent(user.userId, body.consentType, body.version);
  }

  @Delete('data')
  deleteData(@CurrentUser() user: { userId: string }) {
    return this.usersService.deleteMyData(user.userId);
  }
}
