import { forwardRef, Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { SellerGuard } from './guards/seller.guard.js';
import { JwtCookieService } from './jwt-cookie.service.js';

@Module({
  imports: [JwtModule.register({}), forwardRef(() => UsersModule)],
  controllers: [AuthController],
  providers: [AuthService, JwtCookieService, JwtAuthGuard, SellerGuard],
  exports: [
    JwtAuthGuard,
    SellerGuard,
    AuthService,
    JwtCookieService,
    forwardRef(() => UsersModule),
  ],
})
export class AuthModule {}
