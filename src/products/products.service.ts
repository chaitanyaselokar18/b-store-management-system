import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateProductDTO, UpdateProductDTO } from './dto/createProduct.dto';
import { ProductEntity } from './entity/product.entity';

@Injectable()
export class ProductsService {
  constructor(private readonly prismaService: PrismaService) {}

  async createProduct(
    user_id: string,
    store_id: string,
    body: CreateProductDTO,
  ): Promise<ProductEntity> {
    const duplicateProduct = await this.prismaService.products.findUnique({
      where: {
        code_sku: body.code_sku,
        store_id: store_id,
        is_deleted: false,
        is_enabled: true,
      },
    });

    if (duplicateProduct)
      throw new ConflictException(
        `Product with same code(${body.code_sku} already present.)`,
      );

    const data = await this.prismaService.products.create({
      data: {
        ...body,
        store_id: store_id,
        created_by_user_id: user_id,
        updated_by_user_id: user_id,
      },
    });

    return new ProductEntity(data);
  }

  async updateProduct(
    user_id: string,
    product_id: string,
    body: UpdateProductDTO,
  ) {
    const product = await this.findProcductById(product_id);

    if (!product)
      throw new NotFoundException(`Failed to find product with product_id`);

    const updateProduct = await this.prismaService.products.update({
      where: {
        id: product_id,
      },
      data: {
        ...body,
        updated_by_user_id: user_id,
      },
    });

    return updateProduct;
  }

  async findProcductById(product_id: string): Promise<ProductEntity | null> {
    return this.prismaService.products.findUnique({
      where: {
        id: product_id,
        is_deleted: false,
        is_enabled: true,
      },
    });
  }

  async findAllProduct(): Promise<ProductEntity[]> {
    const products = await this.prismaService.products.findMany({
      orderBy: {
        created_at: 'desc',
      },
    });

    return products.map((product) => new ProductEntity(product));
  }
}
