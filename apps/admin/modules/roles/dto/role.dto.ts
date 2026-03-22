import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsEmail, IsNotEmpty, IsString } from 'class-validator';
import validator from 'validator';

export class RoleDTO {
  @ApiProperty({ description: 'Title', example: 'Femi' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ description: 'Description', example: 'Ajobs' })
  @IsNotEmpty()
  @IsString()
  description: string;
}
