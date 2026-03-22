import { Controller, Get } from '@nestjs/common';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { MessagePattern } from '@nestjs/microservices';
import { RolesService } from './roles.service';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @MessagePattern('get_roles')
  async getRoles(user: any) {
    return this.rolesService.getRoles(user);
  }

  @MessagePattern('create_role')
  async createRole(data: any) {
    return this.rolesService.createRole(data.user, data.dto);
  }

  @MessagePattern('get_role_by_id')
  async getRoleDetails(user: any, data: any) {
    return this.rolesService.getRoleDetails(user, data);
  }

  @MessagePattern('update_role_by_id')
  async updateRoleById(data: any) {
    return this.rolesService.updateRoleById(data.user, data.id, data.dto);
  }

  @MessagePattern('delete_role_by_id')
  async deleteRoleById(data: any) {
    return this.rolesService.deleteRoleById(data.user, data.id);
  }
}
