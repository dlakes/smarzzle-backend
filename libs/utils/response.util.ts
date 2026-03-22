import {
  ErrorResponseDto,
  SuccessResponseDto,
} from 'libs/common/dto/standard.response.dto';

export function StandardResponse<T = any>(
  data: T,
  message: string = 'Operation was successful',
): SuccessResponseDto<T> {
  return {
    statusCode: 201,
    status: 'success',
    message,
    data,
  };
}

export function SuccessResponse<T = any>(
  data: T,
  message: string = 'Operation was successful',
): SuccessResponseDto<T> {
  return {
    statusCode: 200,
    status: 'success',
    message,
    data,
  };
}

export function BadRequestResponse(
  message: string = 'Bad request',
  errors: any = null,
): ErrorResponseDto {
  return {
    statusCode: 400,
    status: 'error',
    message,
    data: null,
    errors: errors || {
      code: 'BAD_REQUEST',
      detail: 'The request was invalid.',
    },
  };
}

export function ServerErrorResponse(
  message: string = 'Internal server error',
  errors: any = null,
): ErrorResponseDto {
  return {
    statusCode: 500,
    status: 'error',
    message,
    data: null,
    errors: errors || {
      code: 'SERVER_ERROR',
      detail: 'An internal server error occurred.',
    },
  };
}

export function UnauthorizedResponse(
  message: string = 'Unauthorized',
  errors: any = null,
): ErrorResponseDto {
  return {
    statusCode: 403,
    status: 'error',
    message,
    data: null,
    errors: errors || {
      code: 'UNAUTHORIZED',
      detail: 'You are not authorized to perform this action.',
    },
  };
}

export function NotFoundResponse(
  message: string = 'Not found',
  errors: any = null,
): ErrorResponseDto {
  return {
    statusCode: 404,
    status: 'error',
    message,
    data: null,
    errors: errors || {
      code: 'NOT_FOUND',
      detail: 'The requested resource was not found.',
    },
  };
}

export function ConflictResponse(
  message: string = 'Conflict',
  errors: any = null,
): ErrorResponseDto {
  return {
    statusCode: 401,
    status: 'error',
    message,
    data: null,
    errors: errors || {
      code: 'CONFLICT',
      detail: 'There was a conflict with the current state of the resource.',
    },
  };
}
