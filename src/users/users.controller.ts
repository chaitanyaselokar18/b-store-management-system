import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { UserEntity } from './entity/user.entity';
import { CreateUserDTO } from './dto/createUser.dto';
import { UsersService } from './users.service';
import { UpdateUserDTO } from './dto/updateUser.dto';
import { Roles } from 'src/auth/decorator/role.decorator';
import { UserRole } from '@prisma/client';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guard/roles.guard';

@Controller({
  path: 'users',
  version: '1',
})
@ApiTags('Users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(UserRole.USER)
  @ApiOperation({
    summary: 'Get all users',
  })
  @ApiOkResponse({
    type: UserEntity,
    isArray: true,
  })
  findAllUsers() {
    return this.usersService.findAllUsers();
  }

  @Get(':user_id')
  // @Roles(UserRole.SUPERADMIN)
  @ApiOperation({
    summary: 'Get user by ID',
  })
  @ApiParam({
    name: 'user_id',
    description: 'User ID',
    format: 'uuid',
  })
  @ApiOkResponse({
    type: UserEntity,
  })
  findUserById(@Param('user_id', ParseUUIDPipe) user_id: string) {
    return this.usersService.findUserById(user_id);
  }

  @Post()
  @ApiOperation({
    summary: 'Create user',
  })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPERADMIN)
  @ApiBearerAuth()
  @ApiCreatedResponse({
    type: UserEntity,
  })
  createUser(@Body() body: CreateUserDTO) {
    return this.usersService.createUser(body);
  }

  @Patch(':user_id')
  // @Roles(UserRole.SUPERADMIN)
  @ApiOperation({
    summary: 'Update user',
  })
  @ApiParam({
    name: 'user_id',
    format: 'uuid',
  })
  @ApiOkResponse({
    type: UserEntity,
  })
  updateUser(
    @Param('user_id', ParseUUIDPipe) user_id: string,
    @Body() body: UpdateUserDTO,
  ) {
    return this.usersService.updateUser(user_id, body);
  }
}
