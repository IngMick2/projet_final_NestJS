import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../Entities/users.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
    private jwtService: JwtService,
  ) {}

  //creer un compte
  async register(username: string, password: string) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = this.userRepo.create({
      username,
      password: hashedPassword,
    });

    return this.userRepo.save(user);
  }


  //connecter avec ton compte
  async login(username: string, password: string) {
    const user = await this.userRepo.findOne({ where: { username } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Identifiants introuvable');
    }

    const payload = { sub: user.id, username: user.username };

    return {
      
      access_token: this.jwtService.sign(payload),
      message:"Ou konekte avek sikse"
    };
  }
}
