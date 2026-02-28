import { IsString, IsOptional, MaxLength, IsObject, IsIn } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProfileDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(255)
  businessName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(255)
  email?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(500)
  website?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  address?: {
    street?: string;
    city?: string;
    district?: string;
    zip?: string;
    country?: string;
    lat?: number;
    lng?: number;
  };

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @IsIn(['TRY', 'USD', 'EUR'])
  currency?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @IsIn(['tr', 'en'])
  defaultLocale?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(500)
  logoUrl?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(500)
  coverImageUrl?: string;
}

export class UpdateOperatingHoursDto {
  @ApiPropertyOptional({
    example: [{ day: 1, open: '09:00', close: '22:00', isClosed: false }],
  })
  @IsOptional()
  hours?: Array<{
    day: number;
    open: string;
    close: string;
    isClosed: boolean;
  }>;
}

export class UpdateSocialLinksDto {
  @ApiPropertyOptional({
    example: { instagram: 'kahveciistanbul', facebook: '', twitter: '' },
  })
  @IsOptional()
  @IsObject()
  links?: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
    tiktok?: string;
  };
}
