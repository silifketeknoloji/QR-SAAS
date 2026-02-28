import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'info@kahveci.com' })
  @IsEmail({}, { message: 'Gecerli bir email adresi giriniz' })
  email!: string;

  @ApiProperty({ example: 'GucluSifre123!' })
  @IsString()
  @MinLength(1, { message: 'Sifre bos olamaz' })
  password!: string;
}
