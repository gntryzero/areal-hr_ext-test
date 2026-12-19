import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class PositionsService {
  constructor(@Inject('PG_POOL') private readonly pool: Pool) {}

  async list() {
    const res = await this.pool.query(
      `SELECT * FROM positions WHERE deleted_at IS NULL ORDER BY created_at DESC`,
    );
    return res.rows;
  }

  async getById(id: string) {
    const res = await this.pool.query(
      `SELECT * FROM positions WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    if (res.rowCount === 0) {
      throw new NotFoundException('Должность не найдена');
    }
    return res.rows[0];
  }

  async create(data: { name: string }) {
    const res = await this.pool.query(
      `INSERT INTO positions (name) VALUES ($1) RETURNING *`,
      [data.name],
    );
    return res.rows[0];
  }

  async update(id: string, data: { name?: string }) {
    const res = await this.pool.query(
      `UPDATE positions SET name = COALESCE($2, name), updated_at = NOW()
       WHERE id = $1 AND deleted_at IS NULL RETURNING *`,
      [id, data.name ?? null],
    );
    if (res.rowCount === 0) {
      throw new NotFoundException('Должность не найдена');
    }
    return res.rows[0];
  }

  async remove(id: string) {
    const res = await this.pool.query(
      `UPDATE positions SET deleted_at = NOW(), updated_at = NOW()
       WHERE id = $1 AND deleted_at IS NULL RETURNING id`,
      [id],
    );
    if (res.rowCount === 0) {
      throw new NotFoundException('Должность не найдена');
    }
    return { id, deleted: true };
  }
}
