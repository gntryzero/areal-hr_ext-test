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
import { OrganizationsService } from './organizations.service';

const createOrg = Joi.object({
  name: Joi.string().max(255).required(),
  comment: Joi.string().allow('', null).optional(),
});

const updateOrg = Joi.object({
  name: Joi.string().max(255).optional(),
  comment: Joi.string().allow('', null).optional(),
}).min(1);

@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly service: OrganizationsService) {}

  @Get()
  list() {
    return this.service.list();
  }

  @Get(':id')
  getById(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.getById(id);
  }

  @Post()
  create(@Body(new JoiPipe(createOrg)) body: any) {
    return this.service.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body(new JoiPipe(updateOrg)) body: any,
  ) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.remove(id);
  }
}
