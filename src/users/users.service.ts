import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserEntity } from './entity/user.entity';
import { CreateUserDTO } from './dto/createUser.dto';
import * as bcrypt from 'bcrypt';
import { UpdateUserDTO } from './dto/updateUser.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  async createUser(body: CreateUserDTO): Promise<UserEntity> {
    const duplicateUser = await this.prismaService.user.findFirst({
      where: {
        email: body.email,
        is_deleted: false,
      },
    });

    if (duplicateUser)
      throw new ConflictException('User with same email already exists');

    const hashedPassword = await bcrypt.hash(body.password, 10);

    const user = await this.prismaService.user.create({
      data: {
        firstname: body.firstname,
        middlename: body.middlename,
        lastname: body.lastname,
        email: body.email,
        contact: body.contact,
        password: hashedPassword,
        role: body.role,
        store_id: body.store_id,
      },
    });

    return new UserEntity(user);
  }

  async updateUser(user_id: string, body: UpdateUserDTO): Promise<UserEntity> {
    const existingUser = await this.prismaService.user.findFirst({
      where: {
        id: user_id,
        is_active: true,
        is_deleted: false,
      },
    });

    if (!existingUser) {
      throw new NotFoundException('User not found.');
    }

    if (body.email && body.email !== existingUser.email) {
      const duplicateUser = await this.prismaService.user.findFirst({
        where: {
          email: body.email,
          is_deleted: false,
          NOT: {
            id: user_id,
          },
        },
      });

      if (duplicateUser) {
        throw new ConflictException('User with the same email already exists.');
      }
    }

    const updatedUser = await this.prismaService.user.update({
      where: {
        id: user_id,
      },
      data: {
        ...body,
      },
    });

    return new UserEntity(updatedUser);
  }

  async findUserByEmail(email: string): Promise<UserEntity | null> {
    return this.prismaService.user.findFirst({
      where: {
        email: email,
        is_deleted: false,
      },
    });
  }

  async findUserById(user_id: string): Promise<UserEntity | null> {
    return this.prismaService.user.findUnique({
      where: {
        id: user_id,
        is_deleted: false,
      },
    });
  }

  async findAllUsers(): Promise<UserEntity[]> {
    const users = await this.prismaService.user.findMany({
      where: {
        is_deleted: false,
      },
      orderBy: {
        created_at: 'desc',
      },
    });

    return users.map((user) => new UserEntity(user));
  }
}
