import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class VerifyOtpDTO {
  @ApiProperty({ description: 'otp', example: 123456 })
  @IsNotEmpty()
  @IsString()
  code: string;

  @ApiProperty({
    description: 'Email',
    example: 'ajobiewefemi@gmail.com',
  })
  @IsNotEmpty()
  @IsString()
  email: string;

}
