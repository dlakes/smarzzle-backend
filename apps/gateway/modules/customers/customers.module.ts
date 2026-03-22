import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from 'libs/common/jwt/jwt-strategy';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { JwtService } from 'libs/common/jwt/jwt.service';
import { ClientProxiesModule } from 'apps/gateway/src/shared/client-proxies.module';
import { CustomersController } from './customers.controller';

@Module({
  imports: [ClientProxiesModule],
  controllers: [CustomersController],
  providers: [PrismaService, JwtStrategy, JwtService],
})
export class CustomersModule {}
