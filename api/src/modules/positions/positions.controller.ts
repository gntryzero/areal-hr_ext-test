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
import { PositionsService } from './positions.service';

const createPos = Joi.object({
  name: Joi.string().max(255).required(),
});

const updatePos = Joi.object({
  name: Joi.string().max(255).optional(),
}).min(1);

@Controller('positions')
export class PositionsController {
  constructor(private readonly service: PositionsService) {}

  @Get()
  list() {
    return this.service.list();
  }

  @Get(':id')
  getById(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.getById(id);
  }

  @Post()
  create(@Body(new JoiPipe(createPos)) body: any) {
    return this.service.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body(new JoiPipe(updatePos)) body: any,
  ) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.remove(id);
  }
}
