import { Controller, Post, UseGuards, Request, Res, Get, Body } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBody,
  ApiOkResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Response } from 'express';

import { UnauthorizedResponseSchema } from '@/common/schemas/error-response.schema';
import { ResponseBuilder } from '@/common/utils/response.builder';

import { LocalAuthGuard } from '@common/guard/local-auth.guard';

import { AuthService } from './auth.service';
import { LoginDto } from './dtos';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  @ApiOperation({
    summary: 'User login',
    description: 'Login and receive access token in cookie',
  })
  @ApiBody({ type: LoginDto })
  @ApiOkResponse({
    description: 'Login successful. Token will be set in cookie.',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'number', example: 200 },
        message: { type: 'string', example: 'Login successful' },
        data: {
          type: 'object',
          properties: {
            user: {
              type: 'object',
              properties: {
                _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
                email: { type: 'string', example: 'admin@example.com' },
                role: { type: 'string', example: 'admin' },
                firstName: { type: 'string', example: 'John' },
                lastName: { type: 'string', example: 'Doe' },
              },
            },
            token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
          },
        },
      },
    },
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid email or password',
    schema: UnauthorizedResponseSchema,
  })
  async login(@Request() req, @Res({ passthrough: true }) res: Response) {
    const user = req.user;
    const { access_token } = await this.authService.login(user);
    const data = {
      user,
      token: access_token,
    };
    res.cookie('access_token', access_token, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000,
    });
    return ResponseBuilder.ok(data, 'Login successful');
  }
}
