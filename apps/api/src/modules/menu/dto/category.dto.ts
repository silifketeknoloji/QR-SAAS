import { IsOptional, IsString, IsBoolean, IsNumber, IsObject } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({ example: { tr: 'Sicak Icecekler', en: 'Hot Drinks' } })
  @IsObject()
  name!: Record<string, string>;

  @ApiPropertyOptional({ example: { tr: 'Taze demlenmis', en: 'Freshly brewed' } })
  @IsOptional()
  @IsObject()
  description?: Record<string, string>;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiPropertyOptional({ example: 0 })
  @IsOptional()
  @IsNumber()
  sortOrder?: number;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  isVisible?: boolean;
}

export class UpdateCategoryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  name?: Record<string, string>;

  @ApiPropertyOptional()
  @IsOptional()
  @IsObject()
  description?: Record<string, string>;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  sortOrder?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isVisible?: boolean;
}

export class ReorderDto {
  @ApiProperty({ example: [{ id: 'uuid1', sortOrder: 0 }, { id: 'uuid2', sortOrder: 1 }] })
  items!: Array<{ id: string; sortOrder: number }>;
}
