
import { ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Project {
    @ApiProperty({
        description: 'The unique identifier of the project',
        example: 1
    })
    @PrimaryGeneratedColumn()
    id: string;

    @ApiProperty({
        description: 'The name of the project',
        example: 'My Awesome Project',
        maxLength: 255
    })
    @Column({
        type: 'varchar',
        length: 255,
        nullable: false
    })
    name: string;

    @ApiProperty({
        description: 'The description of the project',
        example: 'This is a detailed description of the project',
        maxLength: 1000
    })
    @Column({
        type: 'text',
        nullable: true
    })
    description: string;

    @ApiProperty({
        description: 'Timestamp when the project was created',
        example: '2023-12-07T10:00:00Z'
    })
    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @ApiProperty({
        description: 'Timestamp when the project was last updated',
        example: '2023-12-07T10:30:00Z'
    })
    @UpdateDateColumn({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
        onUpdate: 'CURRENT_TIMESTAMP',
    })
    updatedAt: Date;

    @ApiProperty({
        description: 'Timestamp when the project was soft deleted (null if not deleted)',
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
