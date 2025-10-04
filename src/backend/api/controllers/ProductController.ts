import { Request, Response } from 'express';
import { ProductService } from '../../domain/services/ProductService';
import { ProductCreateRequest, ProductUpdateRequest } from '../../../shared/models';

export class ProductController {
  private productService: ProductService;

  constructor(productService: ProductService) {
    this.productService = productService;
  }

  create = async (req: Request, res: Response) => {
    try {
      const { name, description } = req.body as ProductCreateRequest;
      const product = await this.productService.createProduct(name, description);
      res.status(201).json(product);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };

  getById = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const product = await this.productService.getProduct(id);
      res.json(product);
    } catch (error) {
      res.status(404).json({ error: (error as Error).message });
    }
  };

  getAll = async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const result = await this.productService.getProducts(page, limit);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const { name, description } = req.body as ProductUpdateRequest;
      const product = await this.productService.updateProduct(id, name, description);
      res.json(product);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      await this.productService.deleteProduct(id);
      res.status(204).send();
    } catch (error) {
      res.status(404).json({ error: (error as Error).message });
    }
  };
}
