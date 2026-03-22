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
  Delete,
  Param,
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
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ServerErrorResponseDto } from 'libs/common/dto/standard.response.dto';
import {
  SuccessResponse,
  UnauthorizedResponse,
} from 'libs/utils/response.util';
import { PrismaService } from 'libs/common/prisma/prisma.service';
import { DocumentDTO } from '../../dto/document.dto';
import { ConfigurationDTO } from 'apps/gateway/dto/configuration.dto';

@Controller('admin')
export class AdminController {
  constructor(
    @Inject('ADMIN') private readonly adminClient: ClientProxy,
    private readonly prisma: PrismaService,
  ) {}

  @ApiTags('Admin')
  @Get('profile')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get Admin' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Customer profile fetched successfully',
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
  async customerProfile(@Req() req: Request, @CurrentAdmin() user: any) {
    try {
      const registerRequest$ = this.adminClient.send('get_admin', user);
      const response = await lastValueFrom(registerRequest$);
      return SuccessResponse(response);
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @ApiTags('Admin')
  @Get('dashboard')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get FAQ' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'FAQ fetched successfully',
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
  async getDashboard(@Req() req: Request, @CurrentAdmin() user: any) {
    try {
      const registerRequest$ = this.adminClient.send(
        'get_admin_dashboard',
        user,
      );
      const response = await lastValueFrom(registerRequest$);
      return SuccessResponse(response);
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }


  @ApiTags('Configurations')
  @Get('configurations')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get Notifications' })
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
  async getConfigurations(
    @Req() req: Request,
    @CurrentAdmin() user: any,
  ) {
    try {
      const request$ = this.adminClient.send('get_configurations', user);
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Data fetched successfully',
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

  @ApiTags('Configurations')
  @Post('configurations/create')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Mark Notification as Read' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Notification marked as read successfully',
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
  async createConfigurations(
    @Req() req: Request,
    @CurrentAdmin() user: any,
    @Body() dto: ConfigurationDTO
  ) {
    try {
      const registerRequest$ = this.adminClient.send(
        'create_configurations',
        {
          user,
          dto
        },
      );
      const response = await lastValueFrom(registerRequest$);
      return SuccessResponse(response);
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @ApiTags('Configurations')
  @Post('configurations/update')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Mark Notification as Read' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Notification marked as read successfully',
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
  async updateConfigurations(
    @Req() req: Request,
    @CurrentAdmin() user: any,
    @Body() dto: ConfigurationDTO
  ) {
    try {
      const registerRequest$ = this.adminClient.send(
        'update_configurations',
        {
          user,
          dto
        },
      );
      const response = await lastValueFrom(registerRequest$);
      return SuccessResponse(response);
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }
}
