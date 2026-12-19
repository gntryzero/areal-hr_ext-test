import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class DepartmentsService {
  constructor(@Inject('PG_POOL') private readonly pool: Pool) {}

  async list() {
    const res = await this.pool.query(
      `SELECT * FROM departments WHERE deleted_at IS NULL ORDER BY created_at DESC`,
    );
    return res.rows;
  }

  async getById(id: string) {
    const res = await this.pool.query(
      `SELECT * FROM departments WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    if (res.rowCount === 0) {
      throw new NotFoundException('Отдел не найден');
    }
    return res.rows[0];
  }

  async create(data: {
    organization_id: string;
    parent_id?: string | null;
    name: string;
    comment?: string;
  }) {
    const org = await this.pool.query(
      `SELECT id FROM organizations WHERE id = $1 AND deleted_at IS NULL`,
      [data.organization_id],
    );
    if (org.rowCount === 0) {
      throw new BadRequestException('Организация не существует');
    }

    const res = await this.pool.query(
      `INSERT INTO departments (organization_id, parent_id, name, comment)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        data.organization_id,
        data.parent_id ?? null,
        data.name,
        data.comment ?? null,
      ],
    );
    return res.rows[0];
  }

  async update(
    id: string,
    data: { parent_id?: string | null; name?: string; comment?: string | null },
  ) {
    if (data.parent_id === id) {
      throw new BadRequestException('Отдел не может быть родителем самому себе');
    }
    const res = await this.pool.query(
      `UPDATE departments
       SET parent_id = COALESCE($2, parent_id),
           name = COALESCE($3, name),
           comment = COALESCE($4, comment),
           updated_at = NOW()
       WHERE id = $1 AND deleted_at IS NULL
       RETURNING *`,
      [id, data.parent_id ?? null, data.name ?? null, data.comment ?? null],
    );
    if (res.rowCount === 0) {
      throw new NotFoundException('Отдел не найден');
    }
    return res.rows[0];
  }

  async remove(id: string) {
    const res = await this.pool.query(
      `UPDATE departments SET deleted_at = NOW(), updated_at = NOW()
       WHERE id = $1 AND deleted_at IS NULL RETURNING id`,
      [id],
    );
    if (res.rowCount === 0) {
      throw new NotFoundException('Отдел не найден');
    }
    return { id, deleted: true };
  }
}
