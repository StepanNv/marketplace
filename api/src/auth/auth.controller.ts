import { Body, Controller, Post, Res } from '@nestjs/common';
import { SignInDto } from './dto/sign-in.dto.js';
import { SignUpDto } from './dto/sign-up.dto.js';
import { AuthService } from './auth.service.js';
import { ConfigService } from '@nestjs/config';
import type { Response } from 'express';

const JWT_COOKIE_NAME = 'JWT';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  @Post('sign-in')
  public async signIn(
    @Body() dto: SignInDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { id } = await this.authService.signIn(dto);
    return this.giveJWT(id, res);
  }

  @Post('sign-up')
  public async signUp(
    @Body() dto: SignUpDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { id } = await this.authService.signUp(dto);
    return this.giveJWT(id, res);
  }

  @Post('sign-out')
  public signOut(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(JWT_COOKIE_NAME);
  }

  @Post('refresh')
  public refresh() {
    return this.authService.refresh();
  }

  private async giveJWT(id: string, res: Response) {
    const JWT = await this.authService.generateJWT(id);
    res.cookie(JWT_COOKIE_NAME, JWT, {
      httpOnly: true,
      // secure: true,
      maxAge: this.configService.getOrThrow<number>('JWT_EXPIRES_SEC') * 1000,
    });
  }
}
