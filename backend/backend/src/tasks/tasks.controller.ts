import { Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('tasks')
@Controller('tasks')
export class TasksController {

  @Get()
  findAll() {
    return [];
  }

  @Post()
  create() {
    return { message: 'Task created' };
  }
}
