import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Patch,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiCookieAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import type { AuthRequest } from '../auth/types/auth-request.type.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiCookieAuth('JWT')
  @UseGuards(JwtAuthGuard)
  @Get('me')
  public getMyProfile(@Req() req: AuthRequest) {
    return this.usersService.getMyProfile(req.user.userId);
  }

  @ApiCookieAuth('JWT')
  @UseGuards(JwtAuthGuard)
  @Patch('me')
  public updateMyProfile(
    @Req() req: AuthRequest,
    @Body() dto: UpdateProfileDto,
  ) {
    return this.usersService.updateMyProfile(req.user.userId, dto);
  }

  @ApiCookieAuth('JWT')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  @Patch('me/password')
  public changePassword(
    @Req() req: AuthRequest,
    @Body() dto: ChangePasswordDto,
  ) {
    return this.usersService.changePassword(req.user.userId, dto);
  }

  @Get(':id')
  public async getOneById(@Param('id', ParseUUIDPipe) id: string) {
    const user = await this.usersService.getOneById(id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }
}
