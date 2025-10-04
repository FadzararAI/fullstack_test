import { Router } from 'express';
import { ProductController } from '../controllers/ProductController';

export const createProductRoutes = (
  productController: ProductController
): Router => {
  const router = Router();

  router.post('/', productController.create);
  router.get('/', productController.getAll);
  router.get('/:id', productController.getById);
  router.put('/:id', productController.update);
  router.delete('/:id', productController.delete);

  return router;
};
