import { Product } from '../../../shared/models';
import { query } from '../../infrastructure/database';

export class ProductRepository {
  async create(name: string, description: string): Promise<Product> {
    const result = await query(
      'INSERT INTO products (name, description) VALUES ($1, $2) RETURNING *',
      [name, description]
    );
    return result.rows[0];
  }

  async findById(id: number): Promise<Product | null> {
    const result = await query(
      'SELECT * FROM products WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }

  async findAll(limit: number, offset: number): Promise<Product[]> {
    const result = await query(
      'SELECT * FROM products ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  }

  async count(): Promise<number> {
    const result = await query('SELECT COUNT(*) as count FROM products');
    return parseInt(result.rows[0].count);
  }

  async update(id: number, name: string, description: string): Promise<Product | null> {
    const result = await query(
      'UPDATE products SET name = $1, description = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3 RETURNING *',
      [name, description, id]
    );
    return result.rows[0] || null;
  }

  async delete(id: number): Promise<boolean> {
    const result = await query(
      'DELETE FROM products WHERE id = $1',
      [id]
    );
    return (result.rowCount || 0) > 0;
  }
}
