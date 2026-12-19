import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import * as Joi from 'joi';
import { JoiPipe } from '../../pipes/joi.pipe';
import { DepartmentsService } from './departments.service';

const createDept = Joi.object({
  organization_id: Joi.string().uuid().required(),
  parent_id: Joi.string().uuid().allow(null).optional(),
  name: Joi.string().max(255).required(),
  comment: Joi.string().allow('', null).optional(),
});

const updateDept = Joi.object({
  parent_id: Joi.string().uuid().allow(null).optional(),
  name: Joi.string().max(255).optional(),
  comment: Joi.string().allow('', null).optional(),
}).min(1);

@Controller('departments')
export class DepartmentsController {
  constructor(private readonly service: DepartmentsService) {}

  @Get()
  list() {
    return this.service.list();
  }

  @Get(':id')
  getById(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.getById(id);
  }

  @Post()
  create(@Body(new JoiPipe(createDept)) body: any) {
    return this.service.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body(new JoiPipe(updateDept)) body: any,
  ) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.remove(id);
  }
}
