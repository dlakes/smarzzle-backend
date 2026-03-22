import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class PrimaryRoleDto {
  @ApiProperty({ description: 'Primary Role', example: 'LANDLORD' })
  @IsOptional()
  @IsString()
  primary_role: string;
}
