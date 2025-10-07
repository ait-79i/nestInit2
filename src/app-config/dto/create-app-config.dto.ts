import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateAppConfigDto {
  @ApiProperty({
    description: 'API username for external service authentication',
    example: 'api_user_123',
    maxLength: 255
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  apiUser: string;

  @ApiProperty({
    description: 'API password for external service authentication',
    example: 'secure_password_123',
    maxLength: 255
  })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  apiPassword: string;
}
