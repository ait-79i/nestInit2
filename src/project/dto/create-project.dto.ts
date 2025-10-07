import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength, IsOptional } from 'class-validator';

export class CreateProjectDto {
    @ApiProperty({
        description: 'The name of the project',
        example: 'My Awesome Project',
        maxLength: 255
    })
    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    name: string;

    @ApiProperty({
        description: 'The description of the project',
        example: 'This is a detailed description of the project',
        maxLength: 1000,
        required: false
    })
    @IsOptional()
    @IsString()
    @MaxLength(1000)
    description?: string;
}
