import { Module } from '@nestjs/common';
import { ClientProxiesModule } from 'apps/gateway/src/shared/client-proxies.module';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { JwtStrategy } from 'libs/common/jwt/jwt-strategy';
import { JwtService } from '@nestjs/jwt';
import { RolesController } from './roles.controller';

@Module({
  imports: [ClientProxiesModule],
  controllers: [RolesController],
  providers: [PrismaService, JwtStrategy, JwtService],
})
export class RolesModule {}
