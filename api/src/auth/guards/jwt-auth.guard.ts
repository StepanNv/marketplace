import { Injectable, UnauthorizedException } from '@nestjs/common';
import type { CanActivate, ExecutionContext } from '@nestjs/common';
import type { Response } from 'express';
import { UsersService } from '../../users/users.service.js';
import { AuthService } from '../auth.service.js';
import { JwtCookieService } from '../jwt-cookie.service.js';
import type { AuthRequest } from '../types/auth-request.type.js';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
    private readonly jwtCookieService: JwtCookieService,
  ) {}

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const http = context.switchToHttp();
    const req = http.getRequest<AuthRequest>();
    const token = this.jwtCookieService.getToken(req);
    if (!token) throw new UnauthorizedException();

    const payload = await this.authService.verifyJWT(token);
    if (!payload) throw new UnauthorizedException();

    const { userId, refreshAfter } = payload;
    if (Math.floor(Date.now() / 1000) >= refreshAfter) {
      const user = await this.usersService.getOneById(userId);
      if (!user) throw new UnauthorizedException();

      await this.jwtCookieService.giveJWT(userId, http.getResponse<Response>());
    }

    req.user = { userId };
    return true;
  }
}
