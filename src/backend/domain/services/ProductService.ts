import { ProductRepository } from '../repositories/ProductRepository';
import { Product, PaginatedResponse } from '../../../shared/models';

export class ProductService {
  private productRepository: ProductRepository;

  constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository;
  }

  async createProduct(name: string, description: string): Promise<Product> {
    if (!name || !description) {
      throw new Error('Name and description are required');
    }
    return await this.productRepository.create(name, description);
  }

  async getProduct(id: number): Promise<Product> {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  async getProducts(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Product>> {
    const offset = (page - 1) * limit;
    const [products, total] = await Promise.all([
      this.productRepository.findAll(limit, offset),
      this.productRepository.count()
    ]);

    return {
      data: products,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async updateProduct(id: number, name: string, description: string): Promise<Product> {
    if (!name || !description) {
      throw new Error('Name and description are required');
    }

    const product = await this.productRepository.update(id, name, description);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  async deleteProduct(id: number): Promise<void> {
    const deleted = await this.productRepository.delete(id);
    if (!deleted) {
      throw new Error('Product not found');
    }
  }
}
