import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from '../user/entities/user.entity';

export default registerAs('database', (): TypeOrmModuleOptions => ({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'keyword_helper',
  entities: [User],
  synchronize: process.env.NODE_ENV !== 'production', // Only sync in development
  // logging: process.env.NODE_ENV === 'development',
  logging: false,
  autoLoadEntities: true,
}));
