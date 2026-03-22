import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { CustomersModule } from '../modules/customers/customers.module';
import { RolesModule } from '../modules/roles/roles.module';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'GATEWAY_SOCKET',
        transport: Transport.TCP,
        options: {
          host: process.env.GATEWAY_HOST || 'gro-gateway',
          port: 4010,
        },
      },
    ]),
    CustomersModule,
    RolesModule,
  ],
  controllers: [AdminController],
  providers: [AdminService, PrismaService],
})
export class AdminModule {}
