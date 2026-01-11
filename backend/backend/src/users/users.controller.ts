import { Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('users')
@Controller('users')
export class UsersController {

  @Get()
  findAll() {
    return [];
  }

  @Post()
  create() {
    return { message: 'User created' };
  }
}
