import {
  createParamDecorator,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

export const CurrentAdmin = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    // if (!user || user.user_type !== 'ADMIN') {
    //   throw new ForbiddenException('Admin access only');
    // }

    return user;
  },
);
