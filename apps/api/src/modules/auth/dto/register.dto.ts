import { IsEmail, IsString, MinLength, MaxLength, Matches, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'info@kahveci.com' })
  @IsEmail({}, { message: 'Gecerli bir email adresi giriniz' })
  email!: string;

  @ApiProperty({ example: 'GucluSifre123!' })
  @IsString()
  @MinLength(8, { message: 'Sifre en az 8 karakter olmali' })
  @MaxLength(72, { message: 'Sifre en fazla 72 karakter olmali' })
  password!: string;

  @ApiProperty({ example: 'Kahveci Istanbul' })
  @IsString()
  @MinLength(2, { message: 'Isletme adi en az 2 karakter olmali' })
  @MaxLength(255)
  businessName!: string;

  @ApiProperty({ example: 'kahveci-istanbul' })
  @IsString()
  @MinLength(3, { message: 'Slug en az 3 karakter olmali' })
  @MaxLength(63)
  @Matches(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/, {
    message: 'Slug sadece kucuk harf, rakam ve tire icerebilir',
  })
  slug!: string;

  @ApiPropertyOptional({ example: 'Ahmet' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  firstName?: string;

  @ApiPropertyOptional({ example: 'Yilmaz' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  lastName?: string;
}
