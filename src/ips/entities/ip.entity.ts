import { ApiProperty } from '@nestjs/swagger';
import { User } from 'src/user/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { IpStatus } from '../../common/enums/ip-status.enum';

@Entity()
export class Ip {
  @ApiProperty({
    description: 'The unique identifier of the IP record',
    example: 1
  })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    description: 'The IP address',
    example: '192.168.1.100'
  })
  @Column({
    type: 'varchar',
    length: 45, // Supports both IPv4 and IPv6
    nullable: false,
    unique: true
  })
  address: string;

  @ApiProperty({
    description: 'Description or notes about this IP address',
    example: 'Office network IP',
    required: false
  })
  @Column({
    type: 'text',
    nullable: true
  })
  description: string;

  @ApiProperty({
    description: 'Current status of the IP address',
    enum: IpStatus,
    example: IpStatus.PENDING,
    enumName: 'IpStatus'
  })
  @Column({
    type: 'enum',
    enum: IpStatus,
    default: IpStatus.PENDING
  })
  status: IpStatus;

  @ApiProperty({
    description: 'Legacy field - whether IP is allowed (deprecated, use status instead)',
    example: false,
    deprecated: true
  })
  @Column({
    type: 'boolean',
    default: false
  })
  isAllowed: boolean;

  @ApiProperty({
    description: 'Timestamp when the IP was first recorded',
    example: '2023-12-07T10:00:00Z'
  })
  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @ApiProperty({
    description: 'Timestamp when the IP record was last updated',
    example: '2023-12-07T10:30:00Z'
  })
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })  
  updatedAt: Date;

  @ApiProperty({
    description: 'Timestamp when the IP was last seen/used',
    example: '2023-12-07T09:45:00Z',
    required: false
  })
  @Column({
    type: 'timestamp',
    nullable: true
  })
  lastSeenAt: Date;

  @OneToOne(() => User, (u) => u.ip)
  user: User;
}
