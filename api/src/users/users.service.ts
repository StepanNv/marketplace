import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { hash, verify } from 'argon2';
import { Prisma } from '../generated/prisma/client.js';
import type { UserCreateInput } from '../generated/prisma/models.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { ChangePasswordDto } from './dto/change-password.dto.js';
import type { UpdateProfileDto } from './dto/update-profile.dto.js';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  public createOne(
    data: Pick<
      UserCreateInput,
      'email' | 'firstName' | 'lastName' | 'passwordHash'
    >,
  ) {
    return this.prismaService.user.create({ data });
  }

  public async getOneByEmail(email: string) {
    return this.prismaService.user.findUnique({ where: { email } });
  }

  public async getMyProfile(id: string) {
    const user = await this.prismaService.user.findUnique({
      where: { id },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
        email: true,
        avatarUrl: true,
        updatedAt: true,
      },
    });

    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  public async getOneById(id: string) {
    return this.prismaService.user.findUnique({
      where: { id },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
      },
    });
  }

  public async updateMyProfile(
    id: string,
    { firstName, lastName }: UpdateProfileDto,
  ) {
    if (firstName === undefined && lastName === undefined) {
      throw new BadRequestException('At least one field must be provided');
    }

    try {
      return await this.prismaService.user.update({
        where: { id },
        data: { firstName, lastName },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          role: true,
          createdAt: true,
          email: true,
          avatarUrl: true,
          updatedAt: true,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('User not found');
      }
      throw error;
    }
  }

  public async changePassword(
    id: string,
    { currentPassword, newPassword }: ChangePasswordDto,
  ) {
    const user = await this.prismaService.user.findUnique({
      where: { id },
      select: { passwordHash: true },
    });

    if (!user) throw new NotFoundException('User not found');
    if (!(await verify(user.passwordHash, currentPassword))) {
      throw new ForbiddenException('Invalid current password');
    }

    const passwordHash = await hash(newPassword);
    await this.prismaService.user.update({
      where: { id },
      data: { passwordHash },
      select: { id: true },
    });
  }
}
