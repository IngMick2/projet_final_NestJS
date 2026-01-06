import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-dto';

@Injectable()
export class UsersService {
repo: any;

async create(dto: CreateUserDto) {
  const hash = await bcrypt.hash(dto.password, 10);
  const user = this.repo.create({ ...dto, password: hash });
  return this.repo.save(user);
}

async findByUsername(username: string) {
  return this.repo.findOne({ where: { username } });
}

}
