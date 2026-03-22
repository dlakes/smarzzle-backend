import { Module } from '@nestjs/common';
import { GatewayController } from './gateway.controller';
import { GatewayService } from './gateway.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from 'libs/common/jwt/jwt-strategy';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { JwtService } from 'libs/common/jwt/jwt.service';
import { CustomersModule } from '../modules/customers/customers.module';
import { AdminModule } from '../modules/admin/admin.module';
import { UploaderService } from './uploader/uploader.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1d' },
    }),
    ClientsModule.register([
       {
        name: 'ADMIN',
        transport: Transport.TCP,
        options: {
          host: process.env.ADMIN_HOST || 'gro-admin',
          port: 4000,
        },
      },
      {
        name: 'AUTHENTICATION',
        transport: Transport.TCP,
        options: {
          host: process.env.AUTH_HOST || 'gro-authentication',
          port: 4001,
        },
      },
      {
        name: 'CUSTOMERS',
        transport: Transport.TCP,
        options: {
          host: process.env.CUSTOMERS_HOST || 'gro-customers',
          port: 4002,
        },
      },
      {
        name: 'NOTIFICATIONS',
        transport: Transport.TCP,
        options: {
          host: process.env.NOTIFICATION_HOST || 'gro-notifications',
          port: 4003,
        },
      },
      {
        name: 'ONBOARDING',
        transport: Transport.TCP,
        options: {
          host: process.env.ONBOARDING_HOST || 'gro-onboarding',
          port: 4004,
        },
      },   
    ]),
    CustomersModule,
    AdminModule,
  ],
  controllers: [GatewayController],
  providers: [
    GatewayService,
    PrismaService,
    JwtStrategy,
    JwtService,
    UploaderService,
  ],
})
export class GatewayModule {}
