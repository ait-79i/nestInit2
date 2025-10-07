import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateIpDto } from './dto/create-ip.dto';
import { UpdateIpDto } from './dto/update-ip.dto';
import { UpdateIpStatusDto } from './dto/update-ip-status.dto';
import { Ip } from './entities/ip.entity';
import { IpStatus } from 'src/common/enums/ip-status.enum';

@Injectable()
export class IpsService {
  constructor(
    @InjectRepository(Ip)
    private readonly ipRepository: Repository<Ip>,
  ) { }

  async create(createIpDto: CreateIpDto): Promise<Ip> {
    // Check if IP already exists
    const existingIp = await this.ipRepository.findOne({
      where: { address: createIpDto.address }
    });

    if (existingIp) {
      throw new ConflictException(`IP address ${createIpDto.address} already exists`);
    }

    const ip = this.ipRepository.create({
      ...createIpDto,
      status: createIpDto.status || IpStatus.PENDING,
      lastSeenAt: new Date()
    });

    return await this.ipRepository.save(ip);
  }

  async findAll(): Promise<Ip[]> {
    return await this.ipRepository.find({
      order: { createdAt: 'DESC' }
    });
  }

  async findByStatus(status: IpStatus): Promise<Ip[]> {
    return await this.ipRepository.find({
      where: { status },
      order: { createdAt: 'DESC' }
    });
  }

  async findByAddress(address: string): Promise<Ip | null> {
    return await this.ipRepository.findOne({
      where: { address }
    });
  }

  async findOne(id: number): Promise<Ip> {
    const ip = await this.ipRepository.findOne({
      where: { id }
    });

    if (!ip) {
      throw new NotFoundException(`IP with ID ${id} not found`);
    }

    return ip;
  }


  async updateStatus(id: number, updateStatusDto: UpdateIpStatusDto): Promise<Ip> {
    const ip = await this.findOne(id);

    ip.status = updateStatusDto.status;
    if (updateStatusDto.reason) {
      ip.description = updateStatusDto.reason;
    }

    return await this.ipRepository.save(ip);
  }

  async updateLastSeen(address: string): Promise<void> {
    await this.ipRepository.update(
      { address },
      { lastSeenAt: new Date() }
    );
  }

  async remove(id: number): Promise<void> {
    const ip = await this.findOne(id);
    await this.ipRepository.remove(ip);
  }

}
