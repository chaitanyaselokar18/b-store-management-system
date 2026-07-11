import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { LoginUserDTO } from './dto/loginUser.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(body: LoginUserDTO) {
    if (!body.email) throw new NotFoundException('Failed to find email.');

    if (!body.password) throw new NotFoundException('Failed to find password.');

    const user = await this.usersService.findUserByEmail(body.email);

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const checkPassword = await bcrypt.compare(body.password, user.password);

    if (!checkPassword) throw new UnauthorizedException('Invalid credentials');

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
