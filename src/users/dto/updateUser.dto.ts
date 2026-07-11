import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateUserDTO } from './createUser.dto';

export class UpdateUserDTO extends PartialType(
  OmitType(CreateUserDTO, ['store_id', 'password']),
) {}
