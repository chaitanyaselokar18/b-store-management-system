import { OmitType, PartialType } from '@nestjs/swagger';
import { ProductEntity } from '../entity/product.entity';

export class CreateProductDTO extends OmitType(ProductEntity, [
  'id',
  'store_id',
  'created_at',
  'updated_at',
  'is_deleted',
  'deleted_at',
  'created_by_user_id',
  'updated_by_user_id',
]) {}

export class UpdateProductDTO extends PartialType(CreateProductDTO) {}
