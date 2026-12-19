import { Global, Module } from '@nestjs/common';
import { Pool } from 'pg';

@Global()
@Module({
  providers: [
    {
      provide: 'PG_POOL',
      useFactory: () => {
        return new Pool({
          host: process.env.POSTGRES_HOST || 'localhost',
          port: Number(process.env.POSTGRES_PORT) || 5432,
          user: process.env.POSTGRES_USER || 'hr_user',
          password: process.env.POSTGRES_PASSWORD || 'hr_password',
          database: process.env.POSTGRES_DB || 'hr_db',
        });
      },
    },
  ],
  exports: ['PG_POOL'],
})
export class DbModule {}
