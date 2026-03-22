import { Injectable } from '@nestjs/common';
import { PrismaService } from 'libs/common/prisma/prisma.service';

@Injectable()
export class PropertiesService {

    constructor(
        private readonly prisma: PrismaService,
      ) {}

    async addProperty(user: any, dto: any){

        return await this.prisma.property.create({
            data: {
                user_id: user.id,
                type: dto.type,
                street_address: dto.street_address,
                landmark: dto.landmark,
                state: dto.state,
                lga: dto.lga,
                price: dto.price,
                description: dto.description,
                photos: dto.photos
            }
        });
    }

    async allProperties (user) {
        return await this.prisma.property.findMany();
    }

    async myProperties (user) {
        return await this.prisma.property.findMany({
            where: {user_id: user.id }
        });
    }

    async allAmenities (user) {
        return await this.prisma.property.findMany({
            where: {user_id: user.id }
        });
    }
}
