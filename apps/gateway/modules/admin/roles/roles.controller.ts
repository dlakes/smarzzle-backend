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
import { RoleDTO } from 'apps/admin/modules/roles/dto/role.dto';

@ApiTags('Roles Management')
@Controller('admin/roles')
export class RolesController {
  constructor(
    @Inject('ADMIN') private readonly adminClient: ClientProxy,
    private readonly prisma: PrismaService,
  ) {}

  @Get('')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get Roles' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Get Roles successfully',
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
  async GetRole(@Req() req: Request, @CurrentAdmin() user: any) {
    try {
      const request$ = this.adminClient.send('get_roles', user);
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Role fetched successfully',
        data: response,
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @Post('')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create Role' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Role created successfully',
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
  async createRole(
    @Req() req: Request,
    @CurrentAdmin() user: any,
    @Body() dto: RoleDTO,
  ) {
    try {
      const request$ = this.adminClient.send('create_role', {
        user,
        dto,
      });
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Role created successfully',
        data: response,
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get Role by ID' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Get Role by ID successfully',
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
  async getRoleById(
    @Req() req: Request,
    @CurrentAdmin() user: any,
    @Param('id') id: string,
  ) {
    try {
      const request$ = this.adminClient.send('get_role_by_id', {
        user,
        id,
      });
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Role fetched successfully',
        data: response,
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @Post(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update Role' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Update Role successfully',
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
  async updateRoleById(
    @Req() req: Request,
    @CurrentAdmin() user: any,
    @Body() dto: RoleDTO,
    @Param('id') id: string,
  ) {
    try {
      const request$ = this.adminClient.send('update_role_by_id', {
        user,
        id,
        dto,
      });
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Role updated successfully',
        data: response,
      };
    } catch (err: any) {
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete Role' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Get stores successfully',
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
  async deleteRole(
    @Req() req: Request,
    @CurrentAdmin() user: any,
    @Param('id') id: string,
  ) {
    try {
      const request$ = this.adminClient.send('delete_role_by_id', {
        user,
        id,
      });
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Role deleted successfully',
      };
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
