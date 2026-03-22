import { Body, Inject, Injectable } from '@nestjs/common';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { CurrentUser, increasePrice } from 'libs/utils/helpers';
import Stripe from 'stripe';

@Injectable()
export class GatewayService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject('NOTIFICATIONS') private readonly notificationClient: ClientProxy,
  ) {}

  getHello(): string {
    return 'Microservices are UP!';
  }

  async handleCheckrWebhook(@Body() event: any) {
     await this.prisma.webhookLog.create({
      data: {
        type: 'checkr',
        payload: event,
        status: 'success',
      },
    });

    return {
      statusCode: 200,
      message: 'Data received successfully',
    };


  }

}
