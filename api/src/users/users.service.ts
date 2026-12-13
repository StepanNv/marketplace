import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  UserCreateInput,
  UserUpdateInput,
} from '../generated/prisma/models.js';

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

  public async getOne({ id }: { id: string }) {
    if (!id) {
      throw new BadRequestException('User ID is required');
    }

    const user = await this.prismaService.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  public async updateOne(id: string, data: UserUpdateInput) {
    const existingUser = await this.getOne({ id });
    return this.prismaService.user.update({
      where: { id: existingUser.id },
      data,
    });
  }
}
