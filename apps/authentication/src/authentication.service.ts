import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { BadRequestResponse } from 'libs/utils/response.util';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { VerifyOtpDTO } from 'apps/onboarding/src/dto/verify_phone_otp.dto';
import { ResetPasswordDTO } from '../dto/reset-password.dto';
import { generateOTP } from 'libs/utils/helpers';

@Injectable()
export class AuthenticationService {
  constructor(
    private readonly prisma: PrismaService,
    private jwtService: JwtService,
    @Inject('NOTIFICATIONS') private readonly notificationClient: ClientProxy,
  ) {}

  async loginCustomer(data) {

    const { email, password } = data;

     if (!email) {
        throw new RpcException({
        statusCode: 400,
        message: `Email is required`,
      });
    }

    const user = await this.prisma.user.findFirst({
      where: { email },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone_number: true,
        password_digest: true,
        is_verified: true,
        is_deleted: true,
      },
    });

    if (!user) {
      throw new RpcException({
        statusCode: 400,
        message: `Account not found`,
      });
    }

    if (user.is_deleted) {
      throw new RpcException({
        statusCode: 400,
        message: `Account not found...`,
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password_digest,
    );

    if (!isPasswordValid) {
      throw new RpcException({
        statusCode: 400,
        message: `Sorry, your email and password combination is not valid`,
      });
    }

    const payload = {
      id: user.id,
      email: user.email,
      phone_number: user.phone_number,
      first_name: user.first_name,
      last_name: user.last_name,
    };

    const access_token = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET,
    });

    const responseUser = {
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      phone_number: user.phone_number,
    };

    return {
      user: responseUser,
      access_token,
    };
  }


  async loginAdmin(data) {
    const { email, password } = data;

    console.log(`ADMIN DATA`, email)

    if (!email) {
        throw new RpcException({
        statusCode: 400,
        message: `Email is required`,
      });
    }

    const user = await this.prisma.admin.findFirst({
      where: {
        email: email,
      },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        password_digest: true,
        is_deleted: true,
        primary_role: true
      },
    });

    if (!user) {
      throw new RpcException({
        statusCode: 400,
        message: `Account not found`,
      });
    }

    if (user.is_deleted) {
      throw new RpcException({
        statusCode: 400,
        message: `Account not found...`,
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password_digest,
    );

    if (!isPasswordValid) {
      throw new RpcException({
        statusCode: 400,
        message: `Sorry, your email and password combination is not valid`,
      });
    }

    const payload = {
      id: user.id,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      primary_role: user.primary_role,
    };

    const access_token = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET,
    });

    const responseUser = {
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      primary_role: user.primary_role
    };

    return {
      user: responseUser,
      access_token,
    };
  }


  async forgotPassword(data) {
    const { email } = data;

    const user = await this.prisma.user.findFirst({
      where: { email },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone_number: true,
        password_digest: true,
        otp_secret_key: true,
      },
    });

    if (!user) {
      throw new RpcException({
        statusCode: 400,
        message: `Account not found`,
      });
    }

    //send otp
    const code = await generateOTP();

    console.log('OTP code', code);

    await this.notificationClient.emit('send_email', {
      type: 'PASSWORD_RESET',
      first_name: user.first_name,
      email: user.email,
      otp: code,
    });

    await this.prisma.user.update({
      where: { id: user.id },
      data: { otp_secret_key: code },
    });

    //send email logic here
    console.log('Forgot password request for email:', email);

    return {
      id: user.id,
    };
  }

  async verifyOTP(data) {
    const { user_id, code } = data;

    const user = await this.prisma.user.findFirst({
      where: { id: user_id },
    });

    console.log();

    if (!user) {
      throw new RpcException({
        statusCode: 400,
        message: `Account not found`,
      });
    }

    if (user.otp_secret_key !== code) {
      throw new RpcException({
        statusCode: 400,
        message: `Invalid OTP code`,
      });
    }

    return { message: 'OTP verified successfully', user_id: user.id };
  }

  async resetPassword(data: ResetPasswordDTO) {
    const { user_id, password, code } = data;

    const user = await this.prisma.user.findFirst({
      where: { id: user_id },
    });

    console.log('Verifying OTP for user:', user_id, 'with code:', code);

    if (!user) {
      throw new RpcException({
        statusCode: 400,
        message: `Account not found`,
      });
    }

    if (user.otp_secret_key !== code) {
      throw new RpcException({
        statusCode: 400,
        message: `Invalid OTP code`,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await this.prisma.user.update({
      where: { id: user.id },
      data: { password_digest: hashedPassword, otp_secret_key: null },
    });

    return { message: 'Password reset successfully' };
  }
}
