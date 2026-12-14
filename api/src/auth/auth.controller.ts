import { Body, Controller, Post, Res } from '@nestjs/common';
import { SignInDto } from './dto/sign-in.dto.js';
import { SignUpDto } from './dto/sign-up.dto.js';
import { AuthService } from './auth.service.js';
import { JwtCookieService } from './jwt-cookie.service.js';
import type { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtCookieService: JwtCookieService,
  ) {}

  @Post('sign-in')
  public async signIn(
    @Body() dto: SignInDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { id } = await this.authService.signIn(dto);
    return this.jwtCookieService.giveJWT(id, res);
  }

  @Post('sign-up')
  public async signUp(
    @Body() dto: SignUpDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { id } = await this.authService.signUp(dto);
    return this.jwtCookieService.giveJWT(id, res);
  }

  @Post('sign-out')
  public signOut(@Res({ passthrough: true }) res: Response) {
    this.jwtCookieService.clear(res);
  }
}
