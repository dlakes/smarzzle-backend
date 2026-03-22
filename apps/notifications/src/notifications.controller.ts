import { Controller, Get } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { NotificationsService } from './notifications.service';
import { PrismaService } from 'libs/common/prisma/prisma.service';

@Controller()
export class NotificationsController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notificationsService: NotificationsService,
  ) {}

  @EventPattern('send_email')
  async sendEmail(@Payload() data: any) {
    await this.notificationsService.sendEmail(data);
  }

  // @EventPattern('send_push_notification')
  // async triggerPushNotification(@Payload() data: any) {
  //   await this.notificationsService.sendPushNotification(data);
  // }

  @EventPattern('send_sms')
  async sendSMS(@Payload() data: any) {
    await this.notificationsService.sendSms(data);
  }

  @EventPattern('save_notification')
  async saveNotication(data: any) {
    await this.notificationsService.save(data);
  }
}
