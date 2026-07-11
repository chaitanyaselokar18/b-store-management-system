import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateStoreDTO } from './dto/createStore.dto';
import { StoreEntity } from './entity/store.entity';

@Injectable()
export class StoresService {
  constructor(private readonly prismaService: PrismaService) {}

  async createStore(body: CreateStoreDTO): Promise<StoreEntity> {
    // const duplicateStore= await this.prismaService.store.findFirst({

    // })

    const data = await this.prismaService.store.create({
      data: {
        ...body,
      },
    });

    return new StoreEntity(data);
  }

  async findStoreById(store_id: string): Promise<StoreEntity | null> {
    return this.prismaService.store.findUnique({
      where: {
        id: store_id,
      },
    });
  }

  async findAllStores(): Promise<StoreEntity[]> {
    const stores = await this.prismaService.store.findMany({
      orderBy: {
        created_at: 'desc',
      },
    });

    return stores.map((store) => new StoreEntity(store));
  }
}
