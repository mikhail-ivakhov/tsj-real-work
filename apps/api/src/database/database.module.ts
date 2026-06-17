import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServiceRequestEntity } from '../tickets/service-request.entity';

const imports = process.env.DATABASE_URL
  ? [
      TypeOrmModule.forRoot({
        type: 'postgres',
        url: process.env.DATABASE_URL,
        entities: [ServiceRequestEntity],
        synchronize: process.env.TYPEORM_SYNC === 'true',
        ssl:
          process.env.DATABASE_SSL === 'true'
            ? { rejectUnauthorized: false }
            : undefined,
      }),
    ]
  : [];

@Module({
  imports,
  exports: imports,
})
export class DatabaseModule {}
