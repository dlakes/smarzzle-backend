import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import validator from 'validator';

export class AdminRegisterDTO {
  @ApiProperty({ description: 'First Name', example: 'Femi' })
  @IsNotEmpty()
  @IsString()
  first_name: string;

  @ApiProperty({ description: 'Last Name', example: 'Ajobs' })
  @IsNotEmpty()
  @IsString()
  last_name: string;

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

  @ApiProperty({ description: 'phone', example: '07033505443' })
  @IsNotEmpty()
  @IsString()
  phone: string;

  @ApiProperty({ description: 'Country Code', example: '+234' })
  @IsNotEmpty()
  @IsString()
  country_code: string;
}
