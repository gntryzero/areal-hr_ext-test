import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { ObjectSchema } from 'joi';

@Injectable()
export class JoiPipe implements PipeTransform {
  constructor(private readonly schema: ObjectSchema) {}

  async transform(value: unknown) {
    try {
      return await this.schema.validateAsync(value, {
        abortEarly: false,
        allowUnknown: false,
        stripUnknown: true,
      });
    } catch (err: any) {
      const messages = err?.details?.map((d: any) => d.message);
      throw new BadRequestException(messages ?? 'Некорректные данные');
    }
  }
}
