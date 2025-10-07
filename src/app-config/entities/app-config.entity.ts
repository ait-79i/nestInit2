import { ApiProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity()
export class AppConfig {
  @ApiProperty({
    description: 'The unique identifier of the app configuration',
    example: 1
  })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    description: 'API username for external service authentication',
    example: 'api_user_123',
    maxLength: 255
  })
  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  apiUser: string;

  @ApiProperty({
    description: 'API password for external service authentication',
    example: 'secure_password_123',
    maxLength: 255
  })
  @Column({
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  apiPassword: string;

  @ApiProperty({
    description: 'Timestamp when the configuration was created',
    example: '2023-12-07T10:00:00Z'
  })
  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @ApiProperty({
    description: 'Timestamp when the configuration was last updated',
    example: '2023-12-07T10:30:00Z'
  })
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  @ApiProperty({
    description: 'Timestamp when the configuration was soft deleted (null if not deleted)',
    example: null,
    required: false
  })
  @Column({
    type: 'timestamp',
    nullable: true,
    default: null,
  })
  deletedAt: Date;
}
