import { OmitType } from '@nestjs/swagger';
import { StoreEntity } from '../entity/store.entity';

export class CreateStoreDTO extends OmitType(StoreEntity, [
  'id',
  'created_at',
  'updated_at',
]) {}
