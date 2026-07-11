import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { StoresService } from './stores.service';
import { StoreEntity } from './entity/store.entity';
import { CreateStoreDTO } from './dto/createStore.dto';

@Controller({
  path: 'stores',
  version: '1',
})
@ApiTags('Stores')
export class StoresController {
  constructor(private readonly storeService: StoresService) {}

  @Get()
  // @Roles(UserRole.SUPERADMIN)
  @ApiOperation({
    summary: 'Get all stores',
  })
  @ApiOkResponse({
    type: StoreEntity,
    isArray: true,
  })
  findAllStores() {
    return this.storeService.findAllStores();
  }

  @Get(':store_id')
  // @Roles(UserRole.SUPERADMIN)
  @ApiOperation({
    summary: 'Get store by ID',
  })
  @ApiParam({
    name: 'store_id',
    description: 'Store ID',
    format: 'uuid',
  })
  @ApiOkResponse({
    type: StoreEntity,
  })
  findStoreById(@Param('store_id', ParseUUIDPipe) store_id: string) {
    return this.storeService.findStoreById(store_id);
  }

  @Post()
  @ApiOperation({
    summary: 'Create store',
  })
  //   @UseGuards(JwtAuthGuard, RolesGuard)
  //   @Roles(UserRole.SUPERADMIN)
  @ApiBearerAuth()
  @ApiCreatedResponse({
    type: StoreEntity,
  })
  createUser(@Body() body: CreateStoreDTO) {
    return this.storeService.createStore(body);
  }
}
