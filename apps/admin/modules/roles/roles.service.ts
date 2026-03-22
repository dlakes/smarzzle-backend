import { Injectable } from '@nestjs/common';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}

  async getRoles(user: any) {
    return await this.prisma.role.findMany();
  }

  async createRole(user: any, dto: any) {
    return await this.prisma.role.create({
      data: {
        name: dto.name,
        description: dto.description,
      },
    });
  }

  async getRoleDetails(user: any, role_id: string) {
    return await this.prisma.role.findFirst({
      where: { id: role_id },
    });
  }

  async updateRoleById(user: any, role_id: string, dto: any) {
    return await this.prisma.role.update({
      where: { id: role_id },
      data: {
        name: dto.name,
        description: dto.description,
      },
    });
  }

  async deleteRoleById(user: any, role_id: string) {
    return await this.prisma.role.delete({
      where: { id: role_id },
    });
  }
}
