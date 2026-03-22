import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsEmail, IsNotEmpty, IsString } from 'class-validator';
import validator from 'validator';

export class RegisterDTO {

  @ApiProperty({ description: 'Email', example: 'ajobiewefemi@gmail.com' })
  @Transform(({ value }) => validator.trim(value))
  @Transform(({ value }) => validator.stripLow(value))
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'new password', example: 'password' })
  @IsNotEmpty()
  @IsString()
  password: string;

}
