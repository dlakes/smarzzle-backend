import { Module } from '@nestjs/common';
import { CustomersController } from './customers.controller';
import { ClientProxiesModule } from 'apps/gateway/src/shared/client-proxies.module';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { JwtStrategy } from 'libs/common/jwt/jwt-strategy';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [ClientProxiesModule],
  controllers: [CustomersController],
  providers: [PrismaService, JwtStrategy, JwtService],
})
export class CustomersModule {}
