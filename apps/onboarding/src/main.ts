import { NestFactory } from '@nestjs/core';
import { OnboardingModule } from './onboarding.module';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    OnboardingModule,
    {
      transport: Transport.TCP,
      options: {
        host: '0.0.0.0',
        port: 4004,
      },
    },
  );
  await app.listen();
  console.log('Onboarding Microservice is running on port 4005...');
}
bootstrap();
