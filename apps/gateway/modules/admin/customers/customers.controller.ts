import {
  Body,
  Controller,
  Get,
  HttpCode,
  Inject,
  Post,
  Query,
  Req,
  UseGuards,
  HttpException,
  HttpStatus,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  Param,
  Delete,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom, catchError } from 'rxjs';
import { CurrentAdmin } from 'libs/common/decorators/current-admin.decorator';
import { JwtAuthGuard } from 'libs/common/jwt/jwt-auth.guard';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ServerErrorResponseDto } from 'libs/common/dto/standard.response.dto';
import {
  SuccessResponse,
  UnauthorizedResponse,
} from 'libs/utils/response.util';
import { PrismaService } from 'libs/common/prisma/prisma.service';

@ApiTags('Customer Management')
@Controller('admin/customers')
export class CustomersController {
  constructor(
    @Inject('ADMIN') private readonly adminClient: ClientProxy,
    private readonly prisma: PrismaService,
  ) {}

  @Get('')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get Customers' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Get Stores successfully',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
    type: UnauthorizedResponse,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  async getCustomers(
    @Req() req: Request,
    @CurrentAdmin() user: any,
    @Query('page') page: string,
    @Query('limit') limit: string,
  ) {
    try {
      const request$ = this.adminClient.send('get_admin_customers', {
        user,
        page: page ?? 1,
        limit: limit ?? 10,
      });
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Products fetched successfully',
        data: response,
      };
    } catch (err: any) {
      console.log(err);
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @Get('index')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get Customers' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Get Stores successfully',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
    type: UnauthorizedResponse,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  async getCustomerDashboard(@Req() req: Request, @CurrentAdmin() user: any) {
    try {
      const request$ = this.adminClient.send('get_customer_index', user);
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Products fetched successfully',
        data: response,
      };
    } catch (err: any) {
      console.log(err);
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @Get('details/:customer_id')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get Customers' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Get Stores successfully',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
    type: UnauthorizedResponse,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  async getCustomerDetails(
    @Req() req: Request,
    @CurrentAdmin() user: any,
    @Param('customer_id') customer_id: string,
  ) {
    try {
      const request$ = this.adminClient.send('get_customer_details', {
        user,
        customer_id,
      });
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Customer details fetched successfully',
        data: response,
      };
    } catch (err: any) {
      console.log(err);
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }
}
