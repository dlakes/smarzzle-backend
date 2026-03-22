import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class HomePreferenceDto {

  @ApiProperty({ description: 'Primary Role', example: 'LANDLORD' })
  @IsOptional()
  @IsString()
  property_type: string;

  @ApiProperty({ description: 'No of Rooms', example: 'LANDLORD' })
  @IsOptional()
  @IsString()
  no_of_bedrooms: number;

  @ApiProperty({ description: 'Budget', example: 'LANDLORD' })
  @IsOptional()
  @IsString()
  budget: number;
}
