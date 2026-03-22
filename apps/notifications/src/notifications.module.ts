import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { PrismaService } from 'libs/common/prisma/prisma.service';
// import { FirebaseProvider } from './firebase.provider';
import { TwilioService } from './twilio/twilio.service';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [],
  controllers: [NotificationsController],
  providers: [
    // FirebaseProvider,
    NotificationsService,
    PrismaService,
    TwilioService,
    ConfigService,
  ],
})
export class NotificationsModule {}
