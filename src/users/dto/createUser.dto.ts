import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsPhoneNumber,
  IsString,
  IsUUID,
  MinLength,
} from 'class-validator';

export class CreateUserDTO {
  @ApiProperty({ example: 'Chaitanya' })
  @IsString()
  firstname: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  middlename?: string;

  @ApiProperty()
  @IsString()
  lastname: string;

  @ApiProperty({ example: 'chaitanya@gmail.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '9876543210' })
  @IsOptional()
  @IsPhoneNumber('IN')
  contact?: string;

  @ApiProperty({ example: 'Password@123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ enum: UserRole })
  @IsEnum(UserRole)
  role: UserRole;

  @ApiProperty({
    example: '6b5d6d1c-3f0b-4d2a-a1d8-f8f69e9b9e5b',
  })
  @IsUUID()
  store_id: string;
}
