import { Controller, Get } from '@nestjs/common';
import { OnboardingService } from './onboarding.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RegisterDTO } from './dto/register.dto';
import { VerifyOtpDTO } from './dto/verify_phone_otp.dto';
import { AdminRegisterDTO } from 'apps/gateway/dto/admin-register.dto';

@Controller()
export class OnboardingController {
  constructor(private readonly onboardingService: OnboardingService) {}

  @MessagePattern('register_customer')
  async registerCustomer(@Payload() data: RegisterDTO) {
    console.log(`Register DTO`, data)
    return this.onboardingService.registerCustomer(data);
  }

  @MessagePattern('verify_otp')
  async verifyOtp(@Payload() data: VerifyOtpDTO) {
    return this.onboardingService.verifyOtp(data);
  }

  // @MessagePattern('register_admin')
  // async registerAdmin(@Payload() data: AdminRegisterDTO) {
  //   return this.onboardingService.registerAdmin(data);
  // }

  @MessagePattern('resend_otp')
  async resendOtp(@Payload() data: { email: string }) {
    return this.onboardingService.resendOtp(data);
  }
}
