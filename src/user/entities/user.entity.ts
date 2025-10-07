import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Ip } from 'src/ips/entities/ip.entity';

@Entity('users')
export class User {
  @ApiProperty({
    description: 'The unique identifier of the user',
    example: 1,
  })
  @PrimaryGeneratedColumn()
  id: string;

  @ApiProperty({
    description: 'The name of the user',
    example: 'John Doe',
    maxLength: 100,
  })
  @Column({ length: 100 })
  name: string;

  @ApiProperty({
    description: 'The email address of the user',
    example: 'john.doe@example.com',
    maxLength: 255,
  })
  @Column({ unique: true, length: 255 })
  email: string;

  @ApiProperty({
    description: 'The hashed password of the user',
    example: '$2b$10$...',
    maxLength: 255,
  })
  @Column({ length: 255, select: false })
  password: string;

  @ApiProperty({
    description: 'The phone number of the user',
    example: '+1234567890',
    required: false,
    maxLength: 20,
  })
  @Column({ length: 20, nullable: true })
  phone: string;

  @ApiProperty({
    description: 'The role of the user',
    example: 'user',
    default: 'user',
    maxLength: 50,
  })
  @Column({ default: 'user', length: 50 })
  role: string;

  @ApiProperty({
    description: 'The date when the user was created',
    example: '2024-01-01T00:00:00.000Z',
  })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({
    description: 'The date when the user was last updated',
    example: '2024-01-01T00:00:00.000Z',
  })
  @UpdateDateColumn()
  updatedAt: Date;

  @OneToOne(() => Ip, (ip) => ip.user)
  ip: Ip;
}
