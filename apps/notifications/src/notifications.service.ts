import { Inject, Injectable } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import * as admin from 'firebase-admin';
import { sendActivationMail } from './mailer/ActivateAccount';
import { sendPasswordResetMail } from './mailer/PasswordResetMail';
import { Twilio } from 'twilio';
import { TwilioService } from './twilio/twilio.service';
import { generateRandomBookingId } from 'libs/utils/helpers';

@Injectable()
export class NotificationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly twilioService: TwilioService,
    // @Inject('FIREBASE_ADMIN') private readonly firebase: typeof admin,
  ) {}

  // async sendToDevice(
  //   token: string,
  //   title: string,
  //   body: string,
  //   data?: Record<string, string>,
  // ) {
  //   const message: admin.messaging.Message = {
  //     token,
  //     notification: {
  //       title,
  //       body,
  //     },
  //     data,
  //     android: {
  //       priority: 'high',
  //     },
  //     apns: {
  //       payload: {
  //         aps: {
  //           sound: 'default',
  //         },
  //       },
  //     },
  //   };

  //   return this.firebase.messaging().send(message);
  // }

  async sendEmail(data: any) {
    console.log(data);

    if (data.type == 'SEND_OTP') {
      return await sendActivationMail(data);
    } else if (data.type == 'PASSWORD_RESET') {
      return await sendPasswordResetMail(data);
    }
  }

  // async sendPushNotification(data: any) {
  //   await this.sendToDevice(data.fcm_token, data.title, data.body);
  // }

  async sendSms(data: any) {
    let message = '';
    const type = data.type;

    if (type == 'LOGIN_OTP') {
      message = `Complete your sign up with: ${data.otp}`;
    }

    await this.twilioService.sendSms(data.to, message);
  }

  async save(data: any) {
    await this.prisma.notification.create({
      data: {
        user_id: data.user.id,
        title: data.title,
        category: data.category,
        description: data.description,
        reference: await generateRandomBookingId(),
        others: data.others,
      },
    });
  }
}
