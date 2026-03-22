import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import validator from 'validator';

export class LoginWithPhoneDTO {
  @ApiProperty({ description: 'Country Code', example: '+234' })
  @IsNotEmpty()
  @IsString()
  country_code: string;

  @ApiProperty({ description: 'Phone Number', example: '07033505443' })
  @IsNotEmpty()
  @IsString()
  phone: string;
}
