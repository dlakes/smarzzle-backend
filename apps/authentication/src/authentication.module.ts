import { Module } from '@nestjs/common';
import { AuthenticationController } from './authentication.controller';
import { AuthenticationService } from './authentication.service';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule } from '@nestjs/config';
import { JwtProvider } from './jwt.provider';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    ClientsModule.register([
      {
        name: 'NOTIFICATIONS',
        transport: Transport.TCP,
        options: {
          host: process.env.NOTIFICATION_HOST || 'gro-notifications',
          port: 4003,
        },
      },
    ]),
  ],
  controllers: [AuthenticationController],
  providers: [AuthenticationService, PrismaService, JwtProvider],
})
export class AuthenticationModule {}
