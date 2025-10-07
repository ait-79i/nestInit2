import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { IpStatus } from '../../common/enums/ip-status.enum';

export class UpdateIpStatusDto {
  @ApiProperty({
    description: 'New status for the IP address',
    enum: IpStatus,
    example: IpStatus.APPROVED,
    enumName: 'IpStatus'
  })
  @IsNotEmpty()
  @IsEnum(IpStatus)
  status: IpStatus;

  @ApiProperty({
    description: 'Reason for status change',
    example: 'Approved by admin after verification',
    required: false,
    maxLength: 500
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}
