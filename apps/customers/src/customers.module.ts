import { Module } from '@nestjs/common';
import { CustomersController } from './customers.controller';
import { CustomersService } from './customers.service';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PropertiesModule } from '../modules/properties/properties.module';

@Module({
  imports: [
    PropertiesModule,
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
  controllers: [CustomersController],
  providers: [CustomersService, PrismaService],
})
export class CustomersModule {}
