import { Module } from '@nestjs/common';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';

@Module({
  providers: [
    {
      provide: 'ADMIN',
      useFactory: () =>
        ClientProxyFactory.create({
          transport: Transport.TCP,
          options: {
            host: process.env.ADMIN_HOST || 'smarzzle-admin',
            port: 4000,
          },
        }),
    },
    {
      provide: 'AUTHENTICATION',
      useFactory: () =>
        ClientProxyFactory.create({
          transport: Transport.TCP,
          options: {
            host: process.env.AUTH_HOST || 'smarzzle-authentication',
            port: 4001,
          },
        }),
    },
    {
      provide: 'CUSTOMERS',
      useFactory: () =>
        ClientProxyFactory.create({
          transport: Transport.TCP,
          options: {
            host: process.env.CUSTOMERS_HOST || 'smarzzle-customers',
            port: 4002,
          },
        }),
    },
    {
      provide: 'NOTIFICATIONS',
      useFactory: () =>
        ClientProxyFactory.create({
          transport: Transport.TCP,
          options: {
            host: process.env.NOTIFICATION_HOST || 'smarzzle-notifications',
            port: 4003,
          },
        }),
    },
    {
      provide: 'ONBOARDING',
      useFactory: () =>
        ClientProxyFactory.create({
          transport: Transport.TCP,
          options: {
            host: process.env.ONBOARDING_HOST || 'gro-onboarding',
            port: 4004,
          },
        }),
    },
  ],
  exports: [
    'ONBOARDING',
    'CUSTOMERS',
    'AUTHENTICATION',
    'NOTIFICATIONS',
    'ADMIN',
  ],
})
export class ClientProxiesModule {}
