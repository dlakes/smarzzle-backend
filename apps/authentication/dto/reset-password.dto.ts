import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class ResetPasswordDTO {
  @ApiProperty({ description: 'otp', example: 123456 })
  @IsNotEmpty()
  @IsString()
  code: string;

  @ApiProperty({ description: 'password', example: 123456 })
  @IsNotEmpty()
  @IsString()
  password: string;

  @ApiProperty({
    description: 'User ID',
    example: '2044c09f-b900-4d0a-b97d-72e9fb955b6b',
  })
  @IsNotEmpty()
  @IsString()
  user_id: string;
}
