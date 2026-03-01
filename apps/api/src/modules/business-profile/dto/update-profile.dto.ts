import { IsString, IsOptional, MaxLength, IsObject, IsIn, IsArray, ValidateNested, IsNumber, IsBoolean, Min, Max, Matches } from 'class-validator';
import { Type } from 'class-transformer';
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

class OperatingHourItemDto {
  @IsNumber()
  @Min(0)
  @Max(6)
  day!: number;

  @IsString()
  @Matches(/^\d{2}:\d{2}$/, { message: 'open must be in HH:MM format' })
  open!: string;

  @IsString()
  @Matches(/^\d{2}:\d{2}$/, { message: 'close must be in HH:MM format' })
  close!: string;

  @IsBoolean()
  isClosed!: boolean;
}

export class UpdateOperatingHoursDto {
  @ApiPropertyOptional({
    example: [{ day: 1, open: '09:00', close: '22:00', isClosed: false }],
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OperatingHourItemDto)
  hours?: OperatingHourItemDto[];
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
