import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { PrimaryRoleDto } from '../dto/primary-role.dto.';
import { UpdatePasswordDto } from '../dto/update-password.dto';
import * as bcrypt from 'bcrypt';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { CurrentUser } from 'libs/utils/helpers';
import { HomePreferenceDto } from '../dto/home-preference.dto';
import { AreaOfInterestDto } from '../dto/area-of-interest.dto';

@Injectable()
export class CustomersService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject('NOTIFICATIONS') private readonly notificationClient: ClientProxy,
  ) { }

  async getProfile(user: any) {
    const currentUser = await CurrentUser(user, this.prisma);
    return currentUser;
  }

  async dashboardSummary(user: any){

  }


  async setPrimaryRole(user: any, data: PrimaryRoleDto) {
    const { primary_role } = data;

    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        primary_role
      },
    });

    return {
      message: 'Updated successfully'
    }


  }

  async setHomePreference(user: any, dto: HomePreferenceDto) {

    await this.prisma.user.update({
      where: { id: user.id },
      data: {
         property_type: dto. property_type,
         no_of_bedrooms: dto.no_of_bedrooms,
         budget: dto.budget
      },
    });

    return {
      message: 'Updated successfully'
    }
  }

  async setAreaOfPreference(user: any, dto: AreaOfInterestDto) {

    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        lga_of_choice: dto.lga_of_choice,
        state_of_choice: dto.state_of_choice
      },
    });

    return {
      message: 'Updated successfully'
    }
  }

  async setDefaultAddress(user: any, address_id: string) {
    console.log(address_id);

    // await this.prisma.userAddress.updateMany({
    //   where: { user_id: user.id },
    //   data: {
    //     active: false,
    //   },
    // });

    // const address = await this.prisma.userAddress.update({
    //   where: { id: address_id },
    //   data: {
    //     active: true,
    //   },
    // });

    //return address;
  }

  async updateProfile(user: any, data: any) {
    const updatedUser = await this.prisma.user.update({
      where: { id: user.id },
      data: {
        first_name: data.first_name,
        last_name: data.last_name,
        dob: new Date(data.date_of_birth),
        gender: data.gender,
        //avatar: data.avatar,
      },
    });

    return updatedUser;
  }

  async updatePassword(user: any, dto: UpdatePasswordDto) {
    const currentUser = await this.prisma.user.findFirst({
      where: { id: user.id },
    });

    if (!currentUser) {
      throw new RpcException({
        statusCode: 400,
        message: `'User not found'`,
      });
    }

    const isPasswordCorrect = bcrypt.compareSync(
      dto.old_password,
      currentUser.password_digest,
    );

    if (!isPasswordCorrect) {
      throw new RpcException({
        statusCode: 400,
        message: `Current password is incorrect`,
      });
    }

    if (dto.old_password === dto.new_password) {
      throw new RpcException({
        statusCode: 400,
        message: `You are not allowed to update to your old password`,
      });
    }

    try {
      const hashedPassword = await bcrypt.hash(dto.new_password, 10);

      const updatedPassword = await this.prisma.user.update({
        where: { id: user.id },
        data: {
          password_digest: hashedPassword,
        },
      });

      const { password_digest, ...result } = updatedPassword;
      return updatedPassword;
    } catch (error: any) {
      throw new RpcException({
        statusCode: 400,
        message: error.message,
      });
    }
  }

  async deleteProfile(user: any) {
    const updatedUser = await this.prisma.user.update({
      where: { id: user.id },
      data: {
        is_deleted: true,
      },
    });

    return updatedUser;
  }
}
