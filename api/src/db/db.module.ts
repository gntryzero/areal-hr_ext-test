import { Global, Module } from '@nestjs/common';
import { Pool } from 'pg';

@Global()
@Module({
  providers: [
    {
      provide: 'PG_POOL',
      useFactory: () => {
        return new Pool({
          host: process.env.POSTGRES_HOST || '127.0.0.1',
          port: Number(process.env.POSTGRES_PORT) || 5433,
          user: process.env.POSTGRES_USER || 'areal_specialist',
          password: process.env.POSTGRES_PASSWORD || 'areal_secret_2026',
          database: process.env.POSTGRES_DB || 'areal_hr',
        });
      },
    },
  ],
  exports: ['PG_POOL'],
})
export class DbModule {}
