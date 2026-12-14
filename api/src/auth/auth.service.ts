import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { hash, verify } from 'argon2';
import type { User } from '../generated/prisma/client.js';
import { UsersService } from '../users/users.service.js';
import type { SignInDto } from './dto/sign-in.dto.js';
import type { SignUpDto } from './dto/sign-up.dto.js';

export type TJWTPayload = {
  userId: User['id'];
  refreshAfter: number;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly usersService: UsersService,
  ) {}

  public async signIn({ email, password }: SignInDto) {
    const user = await this.usersService.getOneByEmail(email);

    if (!user || !(await verify(user.passwordHash, password))) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return user;
  }

  public async signUp({ email, password, firstName, lastName }: SignUpDto) {
    const existingUser = await this.usersService.getOneByEmail(email);

    if (existingUser) throw new ConflictException('User already exists');

    const passwordHash = await hash(password);

    return this.usersService.createOne({
      email,
      firstName,
      lastName,
      passwordHash,
    });
  }

  public signOut() {}

  public refresh() {}

  public async verifyJWT(token: string) {
    try {
      return await this.jwtService.verifyAsync<TJWTPayload>(token, {
        secret: this.configService.getOrThrow<string>('JWT_SECRET'),
      });
    } catch {
      return null;
    }
  }

  public generateJWT(userId: User['id']) {
    const payload = {
      userId,
      refreshAfter:
        Math.floor(Date.now() / 1000) +
        this.configService.getOrThrow<number>('JWT_REFRESH_SEC'),
    };
    return this.jwtService.signAsync(payload, {
      secret: this.configService.getOrThrow<string>('JWT_SECRET'),
      expiresIn: this.configService.getOrThrow<number>('JWT_EXPIRES_SEC'),
    });
  }
}
