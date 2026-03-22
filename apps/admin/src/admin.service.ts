import { Injectable } from '@nestjs/common';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { AdminUser } from 'libs/utils/helpers';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) { }

  async getProfile(user: any) {
    return await AdminUser(user, this.prisma);
  }

  async getDashboard(user: any) {
    return {
      index: 1
    }
  }

  // async getFAQ(user: any) {
  //   return await this.prisma.faq.findMany();
  // }

  // async updateFAQ(user: any, id: string, data: any) {
  //   return await this.prisma.faq.update({
  //     where: { id },
  //     data,
  //   });
  // }

  // async createFAQ(user: any, data: any) {
  //   return await this.prisma.faq.create({
  //     data,
  //   });
  // }

  // async deleteFAQ(user: any, id: string) {
  //   return await this.prisma.faq.delete({
  //     where: { id },
  //   });
  // }


  async getNotifications(user: any, page = 1, limit = 10) {
    page = Number(page);
    limit = Number(limit);
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.notification.findMany({
        skip,
        take: limit,
        orderBy: { created_at: 'desc' },
      }),
      this.prisma.notification.count(),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        lastPage: Math.ceil(total / limit),
        limit,
      },
    };
  }

  async markNotificationAsRead(user: any, id: string) {
    return await this.prisma.notification.update({
      where: { id },
      data: { read_status: true },
    });
  }

  async getNotificationById(user: any, id: string) {
    return await this.prisma.notification.findUnique({
      where: { id },
    });
  }


  async getConfigurations(user: any){
    return await this.prisma.configuration.findMany();
  }

  async createConfigurations(user: any, dto: any) {

    return await this.prisma.configuration.create({
      data: {
        name: dto.name,
        value: dto.valiue
      }
    })
  }

  async updateConfigurations(user: any, dto: any){

    return await this.prisma.configuration.update({
      where: { name: dto.name },
      data: {
        name: dto.name,
        value: dto.valiue
      }
    })
  }
}
