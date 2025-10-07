import { Module } from '@nestjs/common';
import { IpsService } from './ips.service';
import { IpsController } from './ips.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ip } from './entities/ip.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Ip])],
  controllers: [IpsController],
  providers: [IpsService],
})
export class IpsModule {}
