import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { GuestLoginDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService
  ) {}

  async guestLogin(input: GuestLoginDto) {
    const user = await this.prisma.user.create({
      data: {
        authProvider: 'GUEST',
        nickname: input.nickname ?? '访客用户',
        ageConfirmed: input.ageConfirmed ?? false
      }
    });

    const token = await this.jwtService.signAsync({ sub: user.id });
    return { token, user };
  }
}
