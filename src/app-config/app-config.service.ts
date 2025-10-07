import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { CreateAppConfigDto } from './dto/create-app-config.dto';
import { UpdateAppConfigDto } from './dto/update-app-config.dto';
import { AppConfig } from './entities/app-config.entity';

@Injectable()
export class AppConfigService {
  constructor(
    @InjectRepository(AppConfig)
    private readonly appConfigRepository: Repository<AppConfig>,
  ) {}

  async create(createAppConfigDto: CreateAppConfigDto): Promise<AppConfig> {
    const appConfig = this.appConfigRepository.create(createAppConfigDto);
    return await this.appConfigRepository.save(appConfig);
  }

  async findAll(): Promise<AppConfig[]> {
    return await this.appConfigRepository.find({
      where: { deletedAt: IsNull() }
    });
  }

  async findOne(id: number): Promise<AppConfig> {
    const appConfig = await this.appConfigRepository.findOne({
      where: { id, deletedAt: IsNull() }
    });
    
    if (!appConfig) {
      throw new NotFoundException(`App configuration with ID ${id} not found`);
    }
    
    return appConfig;
  }

  async update(id: number, updateAppConfigDto: UpdateAppConfigDto): Promise<AppConfig> {
    const appConfig = await this.findOne(id);
    
    Object.assign(appConfig, updateAppConfigDto);
    return await this.appConfigRepository.save(appConfig);
  }

  async remove(id: number): Promise<void> {
    const appConfig = await this.findOne(id);
    
    // Soft delete
    appConfig.deletedAt = new Date();
    await this.appConfigRepository.save(appConfig);
  }
}
