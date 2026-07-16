import { ApiProperty } from '@nestjs/swagger';
import { Products } from '@prisma/client';
import {
  IsBoolean,
  IsDate,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class ProductEntity implements Products {
  constructor(partial: ProductEntity) {
    Object.assign(this, partial);
  }
  @ApiProperty()
  @IsUUID()
  id: string;

  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  uom: string;

  @ApiProperty()
  @IsNumber()
  price: number;

  @ApiProperty({ nullable: true })
  @IsString()
  code_sku: string;

  @ApiProperty()
  @IsUUID()
  store_id: string;

  @ApiProperty()
  @IsUUID()
  created_by_user_id: string;

  @ApiProperty()
  @IsUUID()
  updated_by_user_id: string;

  @ApiProperty()
  @IsBoolean()
  is_enabled: boolean;

  @ApiProperty()
  @IsBoolean()
  is_deleted: boolean;

  @ApiProperty()
  @IsOptional()
  @IsDate()
  deleted_at: Date | null; //add null

  @ApiProperty()
  @IsDate()
  created_at: Date;

  @ApiProperty()
  @IsDate()
  updated_at: Date;
}
