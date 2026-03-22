import { ApiProperty } from '@nestjs/swagger';

export class StandardResponseDto<T = any> {
  @ApiProperty({ example: 201 })
  statusCode: number = 201;

  @ApiProperty({ example: 'success' })
  status: string = 'success';

  @ApiProperty({ example: 'Operation was successful' })
  message: string;

  @ApiProperty({ required: false })
  data?: T;

  @ApiProperty({ required: false, example: null })
  errors?: any;
}

export class SuccessResponseDto<T = any> extends StandardResponseDto<T> {
  @ApiProperty({ example: 200 })
  statusCode: number = 200;

  @ApiProperty({ example: 'success' })
  status: string = 'success';

  @ApiProperty({ example: 'Operation was successful' })
  message: string = 'Operation was successful';
}

export class ErrorResponseDto extends StandardResponseDto {
  @ApiProperty({ example: 400 })
  statusCode: number = 400;

  @ApiProperty({ example: 'error' })
  status: string = 'error';

  @ApiProperty({ example: 'An error occurred' })
  message: string = 'An error occurred';

  @ApiProperty({ example: null })
  data: any = null;

  @ApiProperty({ example: { code: 'ERR001', detail: 'Invalid request' } })
  errors: any;
}

export class NotFoundResponseDto {
  @ApiProperty({ example: 404 })
  statusCode: number = 404;

  @ApiProperty({ example: 'error' })
  status: string = 'error';

  @ApiProperty({ example: 'Resource not found' })
  message: string;
}

export class ServerErrorResponseDto {
  @ApiProperty({ example: 500 })
  statusCode: number = 500;

  @ApiProperty({ example: 'error' })
  status: string = 'error';

  @ApiProperty({ example: 'Internal server error' })
  message: string;

  @ApiProperty({ example: 'Detailed error message here' })
  error: string;
}
