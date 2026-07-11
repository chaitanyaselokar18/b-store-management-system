import { PartialType } from '@nestjs/swagger';
import { CreateStoreDTO } from './createStore.dto';

export class UpdateStoreDTO extends PartialType(CreateStoreDTO) {}
