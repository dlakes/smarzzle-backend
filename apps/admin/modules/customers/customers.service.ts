import { Injectable } from '@nestjs/common';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class CustomersService {
  constructor(private readonly prisma: PrismaService) {}

  async getCustomers(user: any, page = 1, limit = 10) {
    page = Number(page);
    limit = Number(limit);
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where: {
          user_type: 'CUSTOMER',
        },
        select: {
          id: true,
          first_name: true,
          last_name: true,
          email: true,
          email_verified: true,
          created_at: true,
        },
        skip,
        take: limit,
        orderBy: { created_at: 'desc' }, // optional but recommended
      }),
      this.prisma.user.count(),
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

  async getCustomerIndex(user: any) {
    return {
      total_users: await this.prisma.user.count(),
      active_users: 0,
      pending_users: 0,
      blocked_users: 0,
    };
  }

  async getCustomerDetails(user: any, customer_id: string) {
    const customer = await this.prisma.user.findFirst({
      where: { id: customer_id },
      include: {
        cards: true,
        orders: true,
        user_address: true,
        user_devices: true,
      },
    });

    const { password_digest, ...safeUser } = customer;

    return {
      ...safeUser,
      total_orders: customer.orders.length,
      completed_orders: 0, //customer.orders.filter(order => order.status === 'COMPLETED').length,
      pending_orders: 0, //customer.orders.filter(order => order.status === 'PENDING').length,
      total_amount_spent: 0, //customer.orders.reduce((sum, order) => sum + (order.total_amount || 0), 0),
    };
  }
}
