import { Injectable } from '@nestjs/common';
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

  public async getOneById(id: string) {
    return this.prismaService.user.findUnique({ where: { id } });
  }

  public async getOneByEmail(email: string) {
    return this.prismaService.user.findUnique({ where: { email } });
  }

  public async updateOne(id: string, data: UserUpdateInput) {
    return this.prismaService.user.update({
      where: { id },
      data,
    });
  }
}
