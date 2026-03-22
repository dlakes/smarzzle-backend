import {
  Body,
  Controller,
  Get,
  HttpCode,
  Inject,
  Post,
  Query,
  Req,
  UseGuards,
  HttpException,
  HttpStatus,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  Param,
  Delete,
  Res,
} from '@nestjs/common';
import { GatewayService } from './gateway.service';
import { Express } from 'express';
import { ClientProxy, EventPattern } from '@nestjs/microservices';
import { lastValueFrom, catchError } from 'rxjs';
import { CurrentUser } from 'libs/common/decorators/current-user.decorator';
import { JwtAuthGuard } from 'libs/common/jwt/jwt-auth.guard';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RegisterDTO } from 'apps/onboarding/src/dto/register.dto';
import { VerifyOtpDTO } from 'apps/onboarding/src/dto/verify_phone_otp.dto';
import { LoginDTO } from 'apps/authentication/dto/login.dto';
import { LoginWithPhoneDTO } from 'apps/authentication/dto/login-with-phone.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import * as XLSX from 'xlsx';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { ForgotPasswordDTO } from 'apps/authentication/dto/forgot-password.dto';
import { ResetPasswordDTO } from 'apps/authentication/dto/reset-password.dto';
import { ResendOtpDTO } from 'apps/onboarding/src/dto/resend_otp.dto';
import { WebhookPayloadDto } from './dto/webhook.payload.dto';
import Stripe from 'stripe';
import * as dotenv from 'dotenv';
import { ServerErrorResponseDto } from 'libs/common/dto/standard.response.dto';
import { AdminRegisterDTO } from '../dto/admin-register.dto';
import { UploaderService } from './uploader/uploader.service';
dotenv.config();

@Controller()
export class GatewayController {
  constructor(
    private readonly gatewayService: GatewayService,
    private readonly prisma: PrismaService,
    private readonly uploaderService: UploaderService,
    @Inject('ONBOARDING') private readonly onboardingClient: ClientProxy,
    @Inject('AUTHENTICATION') private readonly authenticationClient: ClientProxy,
    @Inject('NOTIFICATIONS') private readonly notificationClient: ClientProxy,
  ) { }


  @Get('health')
  async getHello() {
    return this.gatewayService.getHello();
  }

  // @Post('upload-stores')
  // @ApiConsumes('multipart/form-data')
  // @ApiBody({
  //   schema: {
  //     type: 'object',
  //     properties: {
  //       file: {
  //         type: 'string',
  //         format: 'binary',
  //       },
  //     },
  //   },
  // })
  // @UseInterceptors(
  //   FileInterceptor('file', {
  //     fileFilter: (req, file, cb) => {
  //       if (!file.originalname.match(/\.(xls|xlsx)$/)) {
  //         return cb(
  //           new BadRequestException('Only Excel files are allowed'),
  //           false,
  //         );
  //       }
  //       cb(null, true);
  //     },
  //     limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  //   }),
  // )
  // async uploadExcel(@UploadedFile() file: Express.Multer.File) {
  //   if (!file) {
  //     throw new BadRequestException('File is required');
  //   }

  //   // Read Excel file from buffer
  //   const workbook = XLSX.read(file.buffer, { type: 'buffer' });

  //   // Get first sheet
  //   const sheetName = workbook.SheetNames[0];
  //   const sheet = workbook.Sheets[sheetName];

  //   // Convert sheet to JSON
  //   const data = XLSX.utils.sheet_to_json(sheet);

  //   await this.gatewayService.importProducts(data);

  //   return {
  //     message: 'Excel data extracted successfully',
  //     totalRecords: data.length,
  //     data,
  //   };
  // }


  @ApiTags('Customer Onboarding')
  @Post('customer/register')
  @HttpCode(200)
  async registerCustomer(@Req() req: Request, @Body() dto: RegisterDTO) {
    try {
      console.log('Register DTO received at Gateway:', dto);
      const response$ = this.onboardingClient.send('register_customer', dto);
      const response = await lastValueFrom(response$);
      return {
        statusCode: 200,
        message: 'Customer registered successfully',
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @ApiTags('Customer Onboarding')
  @Post('/customer/resend-otp')
  @HttpCode(200)
  async resendOtp(@Req() req: Request, @Body() dto: ResendOtpDTO) {
    try {
      const registerRequest$ = this.onboardingClient.send('resend_otp', dto);
      const response = await lastValueFrom(registerRequest$);
      return {
        statusCode: 200,
        message: 'OTP resent successfully',
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @ApiTags('Customer Onboarding')
  @Post('/customer/verify-otp')
  @HttpCode(200)
  async verifyOtp(@Req() req: Request, @Body() dto: VerifyOtpDTO) {
    try {
      const registerRequest$ = this.onboardingClient.send('verify_otp', dto);
      const response = await lastValueFrom(registerRequest$);
      return {
        statusCode: 200,
        message: 'OTP validated successfully',
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @ApiTags('Admin Onboarding')
  @Post('admin/register')
  @HttpCode(200)
  async registerAdmin(@Req() req: Request, @Body() dto: AdminRegisterDTO) {
    try {
      console.log('Register DTO received at Gateway:', dto);
      const response$ = this.onboardingClient.send('register_admin', dto);
      const response = await lastValueFrom(response$);
      return {
        statusCode: 200,
        message: 'Admin registered successfully',
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @ApiTags('Customer Authentication')
  @Post('customer/login')
  @HttpCode(200)
  async loginCustomer(@Req() req: Request, @Body() dto: LoginDTO) {
    try {
      const registerRequest$ = this.authenticationClient.send(
        'login_customer',
        dto,
      );
      const response = await lastValueFrom(registerRequest$);
      return {
        statusCode: 200,
        message: 'User logged in',
        data: response,
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }


  @ApiTags('Admin Authentication')
  @Post('admin/login')
  @HttpCode(200)
  async loginAdmin(@Req() req: Request, @Body() dto: LoginDTO) {
    try {
      const registerRequest$ = this.authenticationClient.send(
        'login_admin',
        dto,
      );
      const response = await lastValueFrom(registerRequest$);
      return {
        statusCode: 200,
        message: 'User logged in',
        data: response,
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @ApiTags('Forgot Password')
  @Post('password')
  @HttpCode(200)
  async forgotPassword(@Req() req: Request, @Body() dto: ForgotPasswordDTO) {
    try {
      const registerRequest$ = this.authenticationClient.send(
        'forgot_password',
        dto,
      );
      const response = await lastValueFrom(registerRequest$);
      return {
        statusCode: 200,
        message: 'User logged in',
        data: response,
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @ApiTags('Forgot Password')
  @Post('password/verify')
  @HttpCode(200)
  async verifyOTP(@Req() req: Request, @Body() dto: VerifyOtpDTO) {
    try {
      const registerRequest$ = this.authenticationClient.send(
        'verify_password_otp',
        dto,
      );
      const response = await lastValueFrom(registerRequest$);
      return {
        statusCode: 200,
        message: 'User logged in',
        data: response,
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @ApiTags('Forgot Password')
  @Post('password/reset')
  @HttpCode(200)
  async resetPassword(@Req() req: Request, @Body() dto: ResetPasswordDTO) {
    try {
      const registerRequest$ = this.authenticationClient.send(
        'reset_password',
        dto,
      );
      const response = await lastValueFrom(registerRequest$);
      return {
        statusCode: 200,
        message: 'Password reset successfully',
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

}
