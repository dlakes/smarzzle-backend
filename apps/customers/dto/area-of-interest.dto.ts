import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class AreaOfInterestDto {

  @ApiProperty({ description: 'LGA of choice', example: 'Ikeja' })
  @IsOptional()
  @IsString()
  lga_of_choice: string;

  @ApiProperty({ description: 'State of Choice', example: 'Lagos' })
  @IsOptional()
  @IsString()
  state_of_choice: string;
}
