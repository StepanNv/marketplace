import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { CanActivate, ExecutionContext } from '@nestjs/common';
import { UserRole } from '../../generated/prisma/enums.js';
import { UsersService } from '../../users/users.service.js';
import type { AuthRequest } from '../types/auth-request.type.js';

@Injectable()
export class SellerGuard implements CanActivate {
  constructor(private readonly usersService: UsersService) {}

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<AuthRequest>();
    const user = await this.usersService.getOneById(req.user.userId);
    if (!user) throw new UnauthorizedException();
    if (user.role !== UserRole.SELLER) throw new ForbiddenException();
    return true;
  }
}
