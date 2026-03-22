import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import validator from 'validator';

export class ForgotPasswordDTO {
  @ApiProperty({ description: 'Email', example: 'ajobiewefemi@gmail.com' })
  @Transform(({ value }) => validator.trim(value))
  @Transform(({ value }) => validator.stripLow(value))
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;
}
