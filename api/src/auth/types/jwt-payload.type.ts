import type { User } from '../../generated/prisma/client.js';

export type TJWTPayload = {
  userId: User['id'];
  refreshAfter: number;
  iat: number;
  exp: number;
};
