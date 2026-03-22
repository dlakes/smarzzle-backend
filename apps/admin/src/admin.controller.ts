import { Controller, Get } from '@nestjs/common';
import { AdminService } from './admin.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @MessagePattern('get_admin')
  async getProfile(user: any) {
    return this.adminService.getProfile(user);
  }

  @MessagePattern('get_admin_dashboard')
  async getDashboard(user: any) {
    return this.adminService.getDashboard(user);
  }

  // @MessagePattern('admin_get_faq')
  // async getFAQ(user: any) {
  //   return this.adminService.getFAQ(user);
  // }

  // @MessagePattern('admin_update_faq')
  // async updateFAQ(user: any, id: string, data: any) {
  //   return this.adminService.updateFAQ(user, id, data);
  // }

  // @MessagePattern('admin_create_faq')
  // async createFAQ(user: any, data: any) {
  //   return this.adminService.createFAQ(user, data);
  // }

  // @MessagePattern('admin_delete_faq')
  // async deleteFAQ(user: any, id: string) {
  //   return this.adminService.deleteFAQ(user, id);
  // }


  @MessagePattern('get_admin_notifications')
  async getNotifications(data: any) {
    return this.adminService.getNotifications(data.user, data.page, data.limit);
  }

  @MessagePattern('get_admin_notification_by_id')
  async getNotificationById(data: any) {
    return this.adminService.getNotificationById(data.user, data.id);
  }

  @MessagePattern('mark_notification_as_read')
  async markNotificationAsRead(data: any) {
    return this.adminService.markNotificationAsRead(data.user, data.id);
  }

  @MessagePattern('get_configurations')
  async getConfigurations(user: any) {
    return this.adminService.getConfigurations(user);
  }
  @MessagePattern('create_configurations')
  async createConfigurations(data: any) {
    return this.adminService.createConfigurations(data.user, data.dto);
  }

  @MessagePattern('update_configurations')
  async updateConfigurations(data: any) {
    return this.adminService.updateConfigurations(data.user, data.dto);
  }
  
}
