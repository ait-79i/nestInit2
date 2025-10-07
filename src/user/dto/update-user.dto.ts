import { PartialType } from '@nestjs/swagger';
import { ApiProperty } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiProperty({
    description: 'The refresh token for the user',
    required: false,
    maxLength: 500
  })
  refreshToken?: string;

  @ApiProperty({
    description: 'The access token for the user',
    required: false,
    maxLength: 500
  })
  accessToken?: string;
}
