import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'The name of the user',
    example: 'John Doe',
    maxLength: 100
  })
  name: string;

  @ApiProperty({
    description: 'The email address of the user',
    example: 'john.doe@example.com',
    format: 'email',
    maxLength: 255
  })
  email: string;

  @ApiProperty({
    description: 'The password for the user account',
    example: 'securePassword123',
    minLength: 6,
    maxLength: 255
  })
  password: string;

  @ApiProperty({
    description: 'The phone number of the user',
    example: '+1234567890',
    required: false,
    maxLength: 20
  })
  phone?: string;

  @ApiProperty({
    description: 'The role of the user',
    example: 'user',
    default: 'user',
    required: false,
    maxLength: 50
  })
  role?: string;
}
