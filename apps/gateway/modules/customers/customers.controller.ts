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
import { CurrentUser } from 'libs/common/decorators/current-user.decorator';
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
import { PrimaryRoleDto } from 'apps/customers/dto/primary-role.dto.';
import { UpdateProfiledDto } from 'apps/customers/dto/update-profile.dto';
import { UpdatePasswordDto } from 'apps/customers/dto/update-password.dto';
import { HomePreferenceDto } from 'apps/customers/dto/home-preference.dto';
import { AreaOfInterestDto } from 'apps/customers/dto/area-of-interest.dto';

@ApiTags('Customer')
@Controller('customer')
export class CustomersController {
  constructor(
    @Inject('CUSTOMERS') private readonly customerClient: ClientProxy,
    private readonly prisma: PrismaService,
  ) {}

  @Get('profile')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get Customer Profile' })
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
  async customerProfile(@Req() req: Request, @CurrentUser() user: any) {
    try {
      const registerRequest$ = this.customerClient.send('get_customer', user);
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

  @Post('profile')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update Customer Profile' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Update Customer profile fetched successfully',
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
  async updateProfile(
    @Req() req: Request,
    @CurrentUser() user: any,
    @Body() dto: UpdateProfiledDto,
  ) {
    try {
      const registerRequest$ = this.customerClient.send('update_profile', {
        user,
        dto,
      });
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

  @Post('password')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update Customer Password' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Update Customer password fetched successfully',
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
  async updatePassword(
    @Req() req: Request,
    @CurrentUser() user: any,
    @Body() dto: UpdatePasswordDto,
  ) {
    try {
      const registerRequest$ = this.customerClient.send('update_password', {
        user,
        dto,
      });
      const response = await lastValueFrom(registerRequest$);
      return {
        statusCode: 200,
        message: 'Password updated successfully',
      };
    } catch (err: any) {
      console.log('Error during login:', err);
      const status =
        typeof err?.statusCode === 'number'
          ? err.statusCode
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message = err?.message || 'Internal server error';

      throw new HttpException(message, status);
    }
  }

  @Post('set-primary-role')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get Save address' })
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
  async setPrimaryRole(
    @Req() req: Request,
    @CurrentUser() user: any,
    @Body() dto: PrimaryRoleDto,
  ) {
    try {
      const request$ = this.customerClient.send('set_primary_role', {
        user,
        dto,
      });
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Primary Role set successfully'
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

  @Post('home-preference')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get Save address' })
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
  async saveAddress(
    @Req() req: Request,
    @CurrentUser() user: any,
    @Body() dto: HomePreferenceDto,
  ) {
    try {
      const request$ = this.customerClient.send('save_home_preference', { user, dto });
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Address saved successfully',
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


  @Post('area-of-interest')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get Save address' })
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
  async saveAreaOfInterest(
    @Req() req: Request,
    @CurrentUser() user: any,
    @Body() dto: AreaOfInterestDto,
  ) {
    try {
      const request$ = this.customerClient.send('area_of_preference', { user, dto });
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Area of Interest saved successfully',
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

  @Delete('delete-profile')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Delete Customer Profile' })
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Customer profile deleted successfully',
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
  async deleteAccount(@Req() req: Request, @CurrentUser() user: any) {
    try {
      const request$ = this.customerClient.send('delete_profile', user);
      const response = await lastValueFrom(request$);
      return {
        statusCode: 200,
        message: 'Account deleted successfully',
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
