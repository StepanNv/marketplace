import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request, Response } from 'express';
import type { User } from '../generated/prisma/client.js';
import { AuthService } from './auth.service.js';

const JWT_COOKIE_NAME = 'JWT';

@Injectable()
export class JwtCookieService {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  public getToken(req: Request): string | undefined {
    const token: unknown = req.cookies[JWT_COOKIE_NAME];
    return typeof token === 'string' ? token : undefined;
  }

  public async giveJWT(userId: User['id'], res: Response) {
    const token = await this.authService.generateJWT(userId);
    res.cookie(JWT_COOKIE_NAME, token, {
      httpOnly: true,
      maxAge: this.configService.getOrThrow<number>('JWT_EXPIRES_SEC') * 1000,
    });
  }

  public clear(res: Response) {
    res.clearCookie(JWT_COOKIE_NAME);
  }
}
