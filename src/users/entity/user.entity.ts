import { ApiProperty } from '@nestjs/swagger';
import { $Enums, User, UserRole } from '@prisma/client';
import {
  IsBoolean,
  IsDate,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsString,
  IsUUID,
  MinLength,
} from 'class-validator';
import { Exclude } from 'class-transformer';

export class UserEntity implements User {
  constructor(partial: UserEntity) {
    Object.assign(this, partial);
  }
  @ApiProperty()
  @IsUUID()
  id: string;

  @ApiProperty({ nullable: true })
  @IsOptional()
  @IsString()
  firstname: string | null;

  @ApiProperty()
  @IsOptional()
  @IsString()
  middlename: string | null;

  @ApiProperty()
  @IsOptional()
  @IsString()
  lastname: string | null;

  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty()
  @IsOptional()
  @IsPhoneNumber('IN')
  contact: string | null;

  @ApiProperty()
  @IsString()
  @MinLength(6)
  @Exclude()
  password: string;

  @ApiProperty()
  @IsEnum(UserRole)
  role: $Enums.UserRole;

  @ApiProperty()
  @IsUUID()
  store_id: string;

  @ApiProperty()
  @IsBoolean()
  is_active: boolean;

  @ApiProperty()
  @IsBoolean()
  is_deleted: boolean;

  @ApiProperty()
  @IsOptional()
  @IsDate()
  deleted_at: Date | null;

  @ApiProperty()
  @IsDate()
  created_at: Date;

  @ApiProperty()
  @IsDate()
  update_at: Date;
}
