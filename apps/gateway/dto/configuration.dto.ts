import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import validator from 'validator';

export class ConfigurationDTO {
  @ApiProperty({ description: 'First Name', example: 'Femi' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ description: 'Last Name', example: 'Ajobs' })
  @IsNotEmpty()
  @IsString()
  value: string;
}
