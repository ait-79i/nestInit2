import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsEnum, IsIP, MaxLength } from 'class-validator';
import { IpStatus } from '../../common/enums/ip-status.enum';

export class CreateIpDto {
  @ApiProperty({
    description: 'The IP address (IPv4 or IPv6)',
    example: '192.168.1.100'
  })
  @IsNotEmpty()
  @IsIP()
  address: string;

  @ApiProperty({
    description: 'Description or notes about this IP address',
    example: 'Office network IP',
    required: false,
    maxLength: 1000
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @ApiProperty({
    description: 'Status of the IP address',
    enum: IpStatus,
    example: IpStatus.PENDING,
    enumName: 'IpStatus',
    required: false
  })
  @IsOptional()
  @IsEnum(IpStatus)
  status?: IpStatus;
}
