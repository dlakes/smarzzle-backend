import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdatePasswordDto {
  @ApiProperty({ description: 'Old Password', example: 'password' })
  @IsOptional()
  @IsString()
  old_password: string;

  @ApiProperty({ description: 'New Password', example: 'password' })
  @IsOptional()
  @IsString()
  new_password: string;
}
