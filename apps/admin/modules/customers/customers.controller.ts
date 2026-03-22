import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { CustomersService } from './customers.service';

@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @MessagePattern('get_admin_customers')
  async getCustomers(data: any) {
    return this.customersService.getCustomers(data.user, data.page, data.limit);
  }

  @MessagePattern('get_customer_index')
  async customerIndex(user: any) {
    return this.customersService.getCustomerIndex(user);
  }

  @MessagePattern('get_customer_details')
  async customerDetails(data: any) {
    return this.customersService.getCustomerDetails(
      data.user,
      data.customer_id,
    );
  }
}
