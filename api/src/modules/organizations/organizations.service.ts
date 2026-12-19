import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class OrganizationsService {
  constructor(@Inject('PG_POOL') private readonly pool: Pool) {}

  async list() {
    const res = await this.pool.query(
      `SELECT * FROM organizations WHERE deleted_at IS NULL ORDER BY created_at DESC`,
    );
    return res.rows;
  }

  async getById(id: string) {
    const res = await this.pool.query(
      `SELECT * FROM organizations WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    if (res.rowCount === 0) {
      throw new NotFoundException('Организация не найдена');
    }
    return res.rows[0];
  }

  async create(data: { name: string; comment?: string }) {
    const res = await this.pool.query(
      `INSERT INTO organizations (name, comment) VALUES ($1, $2) RETURNING *`,
      [data.name, data.comment ?? null],
    );
    return res.rows[0];
  }

  async update(id: string, data: { name?: string; comment?: string | null }) {
    const res = await this.pool.query(
      `UPDATE organizations
       SET name = COALESCE($2, name),
           comment = COALESCE($3, comment),
           updated_at = NOW()
       WHERE id = $1 AND deleted_at IS NULL
       RETURNING *`,
      [id, data.name ?? null, data.comment ?? null],
    );
    if (res.rowCount === 0) {
      throw new NotFoundException('Организация не найдена');
    }
    return res.rows[0];
  }

  async remove(id: string) {
    const res = await this.pool.query(
      `UPDATE organizations SET deleted_at = NOW(), updated_at = NOW()
       WHERE id = $1 AND deleted_at IS NULL RETURNING id`,
      [id],
    );
    if (res.rowCount === 0) {
      throw new NotFoundException('Организация не найдена');
    }
    return { id, deleted: true };
  }
}
