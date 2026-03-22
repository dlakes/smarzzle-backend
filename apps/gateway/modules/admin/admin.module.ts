import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from 'libs/common/jwt/jwt-strategy';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { JwtService } from 'libs/common/jwt/jwt.service';
import { ClientProxiesModule } from 'apps/gateway/src/shared/client-proxies.module';
import { AdminController } from './admin.controller';
import { CustomersModule } from './customers/customers.module';
import { RolesModule } from './roles/roles.module';

@Module({
  imports: [
    ClientProxiesModule,
    CustomersModule,
    RolesModule,
  ],
  controllers: [AdminController],
  providers: [PrismaService, JwtStrategy, JwtService],
})
export class AdminModule {}
