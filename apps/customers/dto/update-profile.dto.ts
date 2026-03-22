import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class UpdateProfiledDto {
  @ApiProperty({ description: 'First Name', example: 'Femmy' })
  @IsOptional()
  @IsString()
  first_name: string;

  @ApiProperty({ description: 'Last Name', example: 'Ajobs' })
  @IsOptional()
  @IsString()
  last_name: string;

  @ApiProperty({ description: 'DOB', example: '1999-01-12' })
  @IsOptional()
  @IsString()
  dob: string;

  @ApiProperty({ description: 'Gender', example: 'male' })
  @IsOptional()
  @IsString()
  gender: string;

  // @ApiProperty({ description: 'Profile Avatar in base64', example: 'password' })
  // @IsOptional()
  // @IsString()
  // avatar: string;
}
