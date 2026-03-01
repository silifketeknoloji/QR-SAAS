import { IsOptional, IsString, IsBoolean, IsObject, MaxLength, IsIn } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateQrCodeDto {
  @ApiPropertyOptional({ example: 'Masa 5' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  label?: string;

  @ApiPropertyOptional({ example: '5' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  tableNumber?: string;

  @ApiPropertyOptional({ example: 'Bahce' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  location?: string;

  @ApiPropertyOptional({ example: { foreground: '#000000', background: '#FFFFFF' } })
  @IsOptional()
  @IsObject()
  styleConfig?: Record<string, any>;
}

export class UpdateQrCodeDto {
  @ApiPropertyOptional({ example: 'Masa 5' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  label?: string;

  @ApiPropertyOptional({ example: '5' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  tableNumber?: string;

  @ApiPropertyOptional({ example: 'Bahce' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  location?: string;

  @ApiPropertyOptional({ example: { foreground: '#000000', background: '#FFFFFF' } })
  @IsOptional()
  @IsObject()
  styleConfig?: Record<string, any>;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class DownloadQrQueryDto {
  @ApiPropertyOptional({ example: 'png', enum: ['png', 'svg'] })
  @IsOptional()
  @IsString()
  @IsIn(['png', 'svg'])
  format?: string = 'png';
}
