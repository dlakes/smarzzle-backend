import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsEmail, IsNotEmpty, IsString } from 'class-validator';
import validator from 'validator';

enum DocumentType {
  TERMS_AND_CONDITIONS = 'TERMS_AND_CONDITIONS',
  PRIVACY_POLICY = 'PRIVACY_POLICY',
  REFUND_POLICY = 'REFUND_POLICY',
}

export class DocumentDTO {
  @ApiProperty({
    description: 'Document Type',
    example: 'TERMS_AND_CONDITIONS',
  })
  @IsNotEmpty()
  @IsString()
  type: DocumentType;

  @ApiProperty({ description: 'Content', example: '<html>head</html>' })
  @IsNotEmpty()
  @IsString()
  content: string;
}
