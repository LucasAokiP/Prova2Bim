import { Controller, Post, Get, Body, Param, Inject } from '@nestjs/Controller';
import { ClientProxy } from '@nestjs/microservices';

@Controller('users')
export class GatewayController {
  constructor(@Inject('USER_SERVICE') private client: ClientProxy) {}

  @Post('register')
  createUser(@Body() data: any) {
    return this.client.send({ cmd: 'create_user' }, data);
  }

  @Post('login')
  login(@Body() data: any) {
    return this.client.send({ cmd: 'login_user' }, data);
  }

  @Get(':email')
  getUser(@Param('email') email: string) {
    return this.client.send({ cmd: 'get_user' }, email);
  }
}