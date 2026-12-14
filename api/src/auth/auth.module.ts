import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { JwtCookieService } from './jwt-cookie.service.js';

@Module({
  imports: [JwtModule.register({}), UsersModule],
  controllers: [AuthController],
  providers: [AuthService, JwtCookieService, JwtAuthGuard],
  exports: [JwtAuthGuard, AuthService, JwtCookieService, UsersModule],
})
export class AuthModule {}
