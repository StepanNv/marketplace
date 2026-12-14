import type { Request } from 'express';
import type { TJWTPayload } from './jwt-payload.type.js';

export type AuthRequest = Request & {
  user: Pick<TJWTPayload, 'userId'>;
};
