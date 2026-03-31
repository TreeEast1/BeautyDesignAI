import { Type } from 'class-transformer';
import { IsArray, IsIn, IsInt, IsOptional, IsString, Max, Min, ValidateNested } from 'class-validator';

class SelectedProjectDto {
  @IsString()
  projectId!: string;

  @IsIn(['light', 'medium', 'strong'])
  intensity!: 'light' | 'medium' | 'strong';

  @IsInt()
  @Min(0)
  @Max(100)
  naturalness!: number;

  @IsOptional()
  @IsString()
  styleDirection?: string;

  @IsOptional()
  @IsString()
  note?: string;
}

export class CreateGenerationDto {
  @IsString()
  imageId!: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SelectedProjectDto)
  projects!: SelectedProjectDto[];

  @IsString()
  stylePresetId!: string;

  @IsIn(['consultation', 'fun'])
  mode!: 'consultation' | 'fun';

  @IsOptional()
  @IsString()
  userNote?: string;
}
