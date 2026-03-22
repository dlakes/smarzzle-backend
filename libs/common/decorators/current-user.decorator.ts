import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export const CurrentUser = createParamDecorator(
  async (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
