import { ApiProperty } from '@nestjs/swagger';
import { Store } from '@prisma/client';
import { IsDate, IsString, IsUUID } from 'class-validator';

export class StoreEntity implements Store {
  constructor(partial: StoreEntity) {
    Object.assign(this, partial);
  }
  @ApiProperty()
  @IsUUID()
  id: string;

  @ApiProperty()
  @IsString()
  trade_name: string;

  @ApiProperty()
  @IsString()
  address: string;

  @ApiProperty()
  @IsString()
  email: string;

  @ApiProperty()
  @IsDate()
  created_at: Date;

  @ApiProperty()
  @IsDate()
  updated_at: Date;
}
