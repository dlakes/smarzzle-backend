import { Controller, Get } from '@nestjs/common';
import { AuthenticationService } from './authentication.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { LoginDTO } from '../dto/login.dto';
import { LoginWithPhoneDTO } from '../dto/login-with-phone.dto';
import { ForgotPasswordDTO } from '../dto/forgot-password.dto';
import { ResetPasswordDTO } from '../dto/reset-password.dto';
import { Verify } from 'crypto';
import { VerifyOtpDTO } from 'apps/onboarding/src/dto/verify_phone_otp.dto';

@Controller()
export class AuthenticationController {
  constructor(private readonly authenticationService: AuthenticationService) {}

  @MessagePattern('login_customer')
  async loginCustomer(@Payload() data: LoginDTO) {
    console.log('Received data in Onboarding Service:', data);
    return this.authenticationService.loginCustomer(data);
  }

  @MessagePattern('login_admin')
  async loginAdmin(@Payload() data: LoginDTO) {
    console.log('Received data in Onboarding Service:', data);
    return this.authenticationService.loginAdmin(data);
  }


  @MessagePattern('forgot_password')
  async forgotPassword(@Payload() data: ForgotPasswordDTO) {
    console.log('Received data in Onboarding Service:', data);
    return this.authenticationService.forgotPassword(data);
  }

  @MessagePattern('verify_password_otp')
  async verifyOTP(@Payload() data: VerifyOtpDTO) {
    console.log('Received data in Onboarding Service:', data);
    return this.authenticationService.verifyOTP(data);
  }

  @MessagePattern('reset_password')
  async resetPassword(@Payload() data: ResetPasswordDTO) {
    console.log('Received data in Authentication Service:', data);
    return this.authenticationService.resetPassword(data);
  }
}
