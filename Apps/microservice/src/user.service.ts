import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  // Banco de dados simulado em memória
  private users = [];

  constructor(private jwtService: JwtService) {}

  async create(userDto: any) {
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(userDto.password, salt);
    
    const newUser = {
      id: Date.now(),
      email: userDto.email,
      password: hashedPassword,
    };
    
    this.users.push(newUser);
    const { password, ...result } = newUser;
    return result;
  }

  async findByEmail(email: string) {
    const user = this.users.find((u) => u.email === email);
    if (!user) return { error: 'Usuário não encontrado' };
    
    const { password, ...result } = user;
    return result;
  }

  async login(credentials: any) {
    const user = this.users.find((u) => u.email === credentials.email);
    if (!user) {
      return { error: 'Credenciais inválidas' };
    }

    const isMatch = await bcrypt.compare(credentials.password, user.password);
    if (!isMatch) {
      return { error: 'Credenciais inválidas' };
    }

    const payload = { sub: user.id, email: user.email };
    
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}