import { Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('projects')
@Controller('projects')
export class ProjectsController {

  @Get()
  findAll() {
    return [];
  }

  @Post()
  create() {
    return { message: 'Project created' };
  }
}
