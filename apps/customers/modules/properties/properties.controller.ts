import { Controller } from '@nestjs/common';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { PropertiesService } from './properties.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class PropertiesController {

    constructor(
        private readonly propertiesService: PropertiesService,
    ) { }


    @MessagePattern('add_property')
    async addProperty(@Payload() data: any) {
        return await this.propertiesService.addProperty(data.user, data.dto);
    }
}
