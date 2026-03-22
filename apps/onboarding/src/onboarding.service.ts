import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { createUser } from 'libs/common/integrations/stripes/index.service';
import { generateOTP } from 'libs/utils/helpers';

@Injectable()
export class OnboardingService {
  constructor(
    private readonly prisma: PrismaService,
    private jwtService: JwtService,
    @Inject('NOTIFICATIONS') private readonly notificationClient: ClientProxy,
  ) {}

  async registerCustomer(data) {
    const { email, password } = data;

    const checkEmail = await this.prisma.user.findFirst({
      where: { email },
    });

    if (checkEmail) {
      throw new RpcException({
        statusCode: 400,
        message: `Account with email already exists!`,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.prisma.user.create({
      data: {
        email: data.email,
        password_digest: hashedPassword,
      },
    });

    const code = await generateOTP();

    console.log('OTP code', code);

    await this.notificationClient.emit('send_email', {
      type: 'SEND_OTP',
      email: user.email,
      otp: code,
    });

    await this.prisma.user.update({
      where: { id: user.id },
      data: { otp_secret_key: code },
    });

    console.log('Registering customer with data:', data);

    //await updateDevice(this.prisma, user.id, data.fcm_token);

    return {
      id: user.id,
      //code: code,
    };
  }

  async verifyOtp(data) {
    const { email, code } = data;

    const user = await this.prisma.user.findFirst({
      where: { email },
      select: {
        id: true,
        otp_secret_key: true,
        email: true,
        first_name: true,
        last_name: true,
        phone_number: true,
        is_verified: true
      },
    });

    console.log('User: ', user);

    if (!user) {
      throw new RpcException({
        statusCode: 404,
        message: `User not found!`,
      });
    }

    if (user.otp_secret_key !== code) {
      throw new RpcException({
        statusCode: 400,
        message: `Invalid OTP!`,
      });
    }

    if(user.is_verified == true) {
      throw new RpcException({
        statusCode: 400,
        message: `Account has been already activated!`,
      });
    }

    await this.prisma.user.update({
      where: {
        id: user.id
      },
      data: {
        is_verified : true
      }
    })

    const payload = {
      id: user.id,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      phone_number: user.phone_number
    };

    const access_token = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET,
    });

    return access_token;
  }

  async resendOtp(data) {
    const { email } = data;

    const user = await this.prisma.user.findFirst({
      where: { email },
    });

    if (!user) {
      throw new RpcException({
        statusCode: 400,
        message: `Account with email does not exist!`,
      });
    }

    if(user.is_verified){
      throw new RpcException({
        statusCode: 400,
        message: `Account already activated`,
      });
    }

    const code = await generateOTP();

    console.log('OTP code', code);

    await this.notificationClient.emit('send_email', {
      type: 'SEND_OTP',
      first_name: user.first_name,
      email: user.email,
      otp: code,
    });

    await this.prisma.user.update({
      where: { id: user.id },
      data: { otp_secret_key: code },
    });

    console.log('Registering customer with data:', data);

    return {
      id: user.id,
    };
  }

  // async registerAdmin(data) {
  //   const { email, phone, password } = data;

  //   const checkEmail = await this.prisma.user.findFirst({
  //     where: { email, user_type: 'ADMIN' },
  //   });

  //   if (checkEmail) {
  //     throw new RpcException({
  //       statusCode: 400,
  //       message: `Account with email already exists!`,
  //     });
  //   }

  //   const hashedPassword = await bcrypt.hash(password, 10);

  //   const user = await this.prisma.user.create({
  //     data: {
  //       email: data.email,
  //       first_name: data.first_name,
  //       last_name: data.last_name,
  //       phone: data.phone,
  //       country_code: data.country_code,
  //       user_type: 'ADMIN',
  //       password_digest: hashedPassword,
  //     },
  //   });

  //   return user;
  // }

}
