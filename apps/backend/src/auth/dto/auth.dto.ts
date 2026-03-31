import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class GuestLoginDto {
  @IsOptional()
  @IsString()
  nickname?: string;

  @IsOptional()
  @IsBoolean()
  ageConfirmed?: boolean;
}
