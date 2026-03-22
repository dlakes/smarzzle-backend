import { Controller, Get } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @MessagePattern('get_customer')
  async getCustomerProfile(user: any) {
    return this.customersService.getProfile(user);
  }

  @MessagePattern('set_primary_role')
  async setPrimaryRole(data: any) {
    return this.customersService.setPrimaryRole(data.user, data.dto);
  }

  @MessagePattern('save_home_preference')
  async setDefaultAddress(data: any) {
    return this.customersService.setHomePreference(data.user, data.dto);
  }

  @MessagePattern('area_of_preference')
  async setAreaOfPreference(data: any) {
    return this.customersService.setAreaOfPreference(data.user, data.dto);
  }

  @MessagePattern('update_profile')
  async updateProfile(data: any) {
    return this.customersService.updateProfile(data.user, data.dto);
  }

  @MessagePattern('update_password')
  async updatePassword(data: any) {
    return this.customersService.updatePassword(data.user, data.dto);
  }

  @MessagePattern('delete_profile')
  async deleteProfile(user: any) {
    return this.customersService.deleteProfile(user);
  }
}
