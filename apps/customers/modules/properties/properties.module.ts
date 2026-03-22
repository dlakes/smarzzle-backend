import { Module } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { PropertiesController } from './properties.controller';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { ConfigService } from '@nestjs/config';

@Module({
  providers: [PropertiesService, PrismaService, ConfigService],
  controllers: [PropertiesController]
})
export class PropertiesModule {}
