import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { z } from 'zod';
import { AuthModule } from './auth/auth.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ProductsModule } from './products/products.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: (env) =>
        z
          .object({
            PORT: z.coerce.number().int().min(1).max(65535),
            JWT_SECRET: z.string().min(1),
            JWT_EXPIRES_SEC: z.coerce.number().int(),
            JWT_REFRESH_SEC: z.coerce.number().int(),
            POSTGRES_PORT: z.coerce.number().int().min(1).max(65535),
            POSTGRES_HOST: z.string().min(1),
            POSTGRES_DB: z.string().min(1),
            POSTGRES_USER: z.string().min(1),
            POSTGRES_PASSWORD: z.string().min(1),
            POSTGRES_URL: z.url(),
          })
          .parse(env),
    }),
    PrismaModule,
    AuthModule,
    ProductsModule,
  ],
})
export class AppModule {}
