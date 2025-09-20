import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Req,
  UseGuards,
  HttpCode,
  HttpStatus,
  Param,
  NotFoundException,
  Put,
  Delete,
} from '@nestjs/common';
import { ParseObjectIdPipe } from '@nestjs/mongoose';
import {
  ApiCookieAuth,
  ApiTags,
  ApiOperation,
  ApiQuery,
  ApiOkResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiBody,
  ApiParam,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
} from '@nestjs/swagger';

import {
  UnauthorizedResponseSchema,
  ForbiddenResponseSchema,
  NotFoundResponseSchema,
} from '@/common/schemas/error-response.schema';
import { ResponseBuilder } from '@/common/utils/response.builder';

import { CreateUserDto, UpdateUserDto } from './dtos';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../../common/guard/jwt-auth.guard';
import { Roles } from '../../common/guard/roles.decorator';
import { RolesGuard } from '../../common/guard/roles.guard';

@ApiCookieAuth('access_token')
@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get user list',
    description: 'Get list of users (admin only).',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    type: Number,
    description: 'Page number (starts from 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Number of items per page',
  })
  @ApiOkResponse({
    description: 'Successfully retrieved user list.',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'number', example: 200 },
        message: { type: 'string', example: 'Get list success' },
        data: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
              email: { type: 'string', example: 'user@example.com' },
              firstName: { type: 'string', example: 'John' },
              lastName: { type: 'string', example: 'Doe' },
              role: { type: 'string', example: 'user' },
              createdAt: { type: 'string', format: 'date-time' },
              updatedAt: { type: 'string', format: 'date-time' },
            },
          },
        },
        metadata: {
          type: 'object',
          properties: {
            currentPage: { type: 'number', example: 1 },
            totalPages: { type: 'number', example: 5 },
            totalItems: { type: 'number', example: 50 },
            itemsPerPage: { type: 'number', example: 10 },
          },
        },
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Not logged in or invalid token',
    schema: UnauthorizedResponseSchema,
  })
  @ApiForbiddenResponse({
    description: 'Access denied (admin only)',
    schema: ForbiddenResponseSchema,
  })
  async list(@Req() req: any, @Query('page') page?: number, @Query('limit') limit?: number) {
    const { items, metadata } = await this.usersService.findAll({
      page: page,
      limit: limit,
    });
    return ResponseBuilder.ok(items, 'Get list success', metadata);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get('/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get user by ID',
    description: 'Get user details by ID (admin only).',
  })
  @ApiParam({ name: 'id', description: 'User ID', type: 'string' })
  @ApiOkResponse({
    description: 'Successfully retrieved user information',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'number', example: 200 },
        message: { type: 'string', example: 'Get user success' },
        data: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
            email: { type: 'string', example: 'user@example.com' },
            firstName: { type: 'string', example: 'John' },
            lastName: { type: 'string', example: 'Doe' },
            role: { type: 'string', example: 'user' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'User not found with this ID',
    schema: NotFoundResponseSchema,
  })
  @ApiUnauthorizedResponse({
    description: 'Not logged in or invalid token',
    schema: UnauthorizedResponseSchema,
  })
  @ApiForbiddenResponse({
    description: 'Access denied (admin only)',
    schema: ForbiddenResponseSchema,
  })
  async get(@Param('id', ParseObjectIdPipe) id: string) {
    const user = await this.usersService.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return ResponseBuilder.ok(user, 'Get user success');
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create user',
    description: 'Create new user (admin only).',
  })
  @ApiBody({ type: CreateUserDto })
  @ApiCreatedResponse({
    description: 'User created successfully.',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'number', example: 201 },
        message: { type: 'string', example: 'Create Success' },
        data: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
            email: { type: 'string', example: 'newuser@example.com' },
            firstName: { type: 'string', example: 'John' },
            lastName: { type: 'string', example: 'Doe' },
            role: { type: 'string', example: 'user' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Not logged in or invalid token',
    schema: UnauthorizedResponseSchema,
  })
  @ApiForbiddenResponse({
    description: 'Access denied (admin only)',
    schema: ForbiddenResponseSchema,
  })
  async create(
    @Body()
    body: CreateUserDto,
  ) {
    const user = await this.usersService.create(body);
    return ResponseBuilder.ok(user, 'Create Success');
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Put('/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Update user',
    description: 'Update user information (admin only).',
  })
  @ApiParam({ name: 'id', description: 'ID of user to update', type: 'string' })
  @ApiBody({ type: UpdateUserDto })
  @ApiOkResponse({
    description: 'User updated successfully',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'number', example: 200 },
        message: { type: 'string', example: 'Update user success' },
        data: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
            email: { type: 'string', example: 'updated@example.com' },
            firstName: { type: 'string', example: 'John' },
            lastName: { type: 'string', example: 'Doe' },
            role: { type: 'string', example: 'user' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'User not found with this ID',
    schema: NotFoundResponseSchema,
  })
  @ApiUnauthorizedResponse({
    description: 'Not logged in or invalid token',
    schema: UnauthorizedResponseSchema,
  })
  @ApiForbiddenResponse({
    description: 'Access denied (admin only)',
    schema: ForbiddenResponseSchema,
  })
  async update(@Param('id', ParseObjectIdPipe) id: string, @Body() body: UpdateUserDto) {
    const updatedUser = await this.usersService.update(id, body);
    return ResponseBuilder.ok(updatedUser, 'Update user success');
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete('/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Delete user',
    description: 'Delete user (admin only).',
  })
  @ApiParam({ name: 'id', description: 'ID of user to delete', type: 'string' })
  @ApiOkResponse({
    description: 'User deleted successfully',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'number', example: 200 },
        message: { type: 'string', example: 'Delete user success' },
        data: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
            email: { type: 'string', example: 'deleted@example.com' },
            firstName: { type: 'string', example: 'John' },
            lastName: { type: 'string', example: 'Doe' },
            role: { type: 'string', example: 'user' },
          },
        },
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'User not found with this ID',
    schema: NotFoundResponseSchema,
  })
  @ApiUnauthorizedResponse({
    description: 'Not logged in or invalid token',
    schema: UnauthorizedResponseSchema,
  })
  @ApiForbiddenResponse({
    description: 'Access denied (admin only)',
    schema: ForbiddenResponseSchema,
  })
  async delete(@Param('id', ParseObjectIdPipe) id: string) {
    const deletedUser = await this.usersService.delete(id);
    return ResponseBuilder.ok(deletedUser, 'Delete user success');
  }
}
