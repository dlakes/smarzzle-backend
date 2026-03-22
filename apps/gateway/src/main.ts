import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './gateway.module';
import { json } from 'body-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { VersioningType } from '@nestjs/common';
import expressBasicAuth from 'express-basic-auth';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { createBullBoard } from '@bull-board/api';
import { Queue } from 'bullmq';
import { ExpressAdapter } from '@bull-board/express';
import { BullMQAdapter } from '@bull-board/api/bullMQAdapter';


async function bootstrap() {
  const app = await NestFactory.create(GatewayModule, {
    logger: WinstonModule.createLogger({
      transports: [
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.timestamp(),
            winston.format.printf(({ timestamp, level, message }) => {
              return `[${timestamp}] ${level}: ${message}`;
            }),
          ),
        }),
        new winston.transports.File({
          filename: 'logs/app.log',
          format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.json(),
          ),
        }),
      ],
      exceptionHandlers: [
        new winston.transports.File({
          filename: 'logs/exceptions.log',
          format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.json(),
          ),
        }),
      ],
      rejectionHandlers: [
        new winston.transports.File({
          filename: 'logs/rejections.log',
          format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.json(),
          ),
        }),
      ],
    }),
  });

  // 🔌 CONNECT MICROSERVICE (TCP)
  // app.connectMicroservice<MicroserviceOptions>({
  //   transport: Transport.TCP,
  //   options: {
  //     host: '0.0.0.0',
  //     port: 4010,
  //   },
  // });

  // await app.startAllMicroservices();

  app.setGlobalPrefix('api');
  app.use(json({ limit: '10mb' }));

  app.enableCors({
    origin: [
      'https://gro-cart.com',
      'https://www.gro-cart.com',
      'https://app.gro-cart.com',
      'http://localhost:5001',
      'http://localhost:3000',
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  const configV1 = new DocumentBuilder()
    .setTitle('Smarzzle API Docs')
    .setDescription('API documentation for Smarzzle Backend')
    .setVersion('1.0')
    .addTag('Smarzzle API')
    .addBearerAuth()
    .build();

  const documentV1 = SwaggerModule.createDocument(app, configV1);
  SwaggerModule.setup('api/doc', app, documentV1, {
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'none',
    },
  });


  // const serverAdapter = new ExpressAdapter();
  // serverAdapter.setBasePath('/queue/monitor');

  // // Create a BullMQ queue
  // const myQueue = new Queue('dispatchQueue', {
  //   connection: {
  //     host: process.env.REDIS_HOST || 'redis',
  //     port: +process.env.REDIS_PORT || 6379,
  //   },
  // });

  // // Create Bull Board with the correct BullMQ queue and ExpressAdapter
  // createBullBoard({
  //   queues: [new BullMQAdapter(myQueue)],
  //   serverAdapter,
  // });

  // app.use('/queue/monitor',
  //   serverAdapter.getRouter()
  // );

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Gateway service is running on: ${await app.getUrl()}`);
  console.log(`📡 TCP Microservice running on port 4010`);
}

bootstrap();
