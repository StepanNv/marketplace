import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { z } from 'zod';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: (env) =>
        z
          .object({
            PORT: z.coerce.number().int().min(1).max(65535),
            POSTGRES_PORT: z.coerce.number().int().min(1).max(65535),
            POSTGRES_HOST: z.string().min(1),
            POSTGRES_DB: z.string().min(1),
            POSTGRES_USER: z.string().min(1),
            POSTGRES_PASSWORD: z.string().min(1),
            POSTGRES_URL: z.url(),
          })
          .parse(env),
    }),
  ],
})
export class AppModule {}
