import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { ProductEntity } from './entity/product.entity';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { CreateProductDTO, UpdateProductDTO } from './dto/createProduct.dto';

@Controller('products')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class ProductsController {
  constructor(private readonly ProductService: ProductsService) {}

  @Get()
  @ApiOperation({
    summary: 'Get all products',
  })
  @ApiOkResponse({
    type: ProductEntity,
    isArray: true,
  })
  findAllStores() {
    return this.ProductService.findAllProduct();
  }

  @Get(':product_id')
  @ApiOperation({
    summary: 'Get product by ID',
  })
  @ApiParam({
    name: 'product_id',
    description: 'Product ID',
    format: 'uuid',
  })
  @ApiOkResponse({
    type: ProductEntity,
  })
  findProductById(@Param('product_id', ParseUUIDPipe) product_id: string) {
    return this.ProductService.findProcductById(product_id);
  }

  @Post()
  @ApiOperation({
    summary: 'Create product',
  })
  @ApiQuery({
    name: 'user_id',
    description: 'user ID',
    format: 'uuid',
  })
  @ApiQuery({
    name: 'store_id',
    description: 'Store ID',
    format: 'uuid',
  })
  @ApiCreatedResponse({
    type: ProductEntity,
  })
  createproduct(
    @Query('user_id', ParseUUIDPipe) user_id: string,
    @Query('store_id', ParseUUIDPipe) store_id: string,
    @Body() body: CreateProductDTO,
  ) {
    return this.ProductService.createProduct(user_id, store_id, body);
  }

  @Patch(':product_id')
  @ApiOperation({
    summary: 'Update product',
  })
  @ApiParam({
    name: 'product_id',
    description: 'Product ID',
    format: 'uuid',
  })
  @ApiQuery({
    name: 'user_id',
    description: 'User ID',
    format: 'uuid',
  })
  updateProduct(
    @Param('product_id', ParseUUIDPipe) product_id: string,
    @Query('user_id', ParseUUIDPipe) user_id: string,
    @Body() body: UpdateProductDTO,
  ) {
    return this.ProductService.updateProduct(user_id, product_id, body);
  }
}
