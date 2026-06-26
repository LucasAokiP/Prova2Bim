import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { UserService } from './user.service';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @MessagePattern({ cmd: 'create_user' })
  async createUser(data: any) {
    return this.userService.create(data);
  }

  @MessagePattern({ cmd: 'login_user' })
  async login(data: any) {
    return this.userService.login(data);
  }

  @MessagePattern({ cmd: 'get_user' })
  async getUser(email: string) {
    return this.userService.findByEmail(email);
  }
}