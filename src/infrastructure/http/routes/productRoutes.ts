import { Router } from 'express';
import { CreateProductController } from '../controllers/CreateProductController';
import { DeleteProductController } from '../controllers/DeleteProductController';
import { ListProductsController } from '../controllers/ListProductsController';
import { UpdateProductController } from '../controllers/UpdateProductController';

/**
 * Controladores ya construidos por la raíz de composición. El router solo
 * conoce la superficie HTTP de cada operación: no instancia casos de uso,
 * no resuelve repositorios y no contiene reglas de negocio.
 */
export interface ProductControllers {
  listProducts: ListProductsController;
  createProduct: CreateProductController;
  updateProduct: UpdateProductController;
  deleteProduct: DeleteProductController;
}

/**
 * Variante con nombres explícitos para quien prefiera declarar las
 * dependencias con el sufijo Controller.
 */
export interface NamedProductControllers {
  listProductsController: ListProductsController;
  createProductController: CreateProductController;
  updateProductController: UpdateProductController;
  deleteProductController: DeleteProductController;
}

export type ProductRouterDependencies = ProductControllers | NamedProductControllers;

/**
 * Construye el router del recurso. Se espera que la aplicación lo monte en
 * /products; por eso la colección vive en "/" y el recurso individual en
 * "/:id". Los handlers delegan en los controladores y estos, a su vez,
 * entregan los rechazos asíncronos a next para el errorHandler.
 */
export function createProductRouter(
  dependencies: ProductRouterDependencies
): Router {
  const controllers = resolveControllers(dependencies);
  const router = Router();

  router.get('/', (req, res, next) => {
    void controllers.listProducts.handle(req, res, next);
  });

  router.post('/', (req, res, next) => {
    void controllers.createProduct.handle(req, res, next);
  });

  router.put('/:id', (req, res, next) => {
    void controllers.updateProduct.handle(req, res, next);
  });

  router.delete('/:id', (req, res, next) => {
    void controllers.deleteProduct.handle(req, res, next);
  });

  return router;
}

function resolveControllers(
  dependencies: ProductRouterDependencies
): ProductControllers {
  if ('listProductsController' in dependencies) {
    return {
      listProducts: dependencies.listProductsController,
      createProduct: dependencies.createProductController,
      updateProduct: dependencies.updateProductController,
      deleteProduct: dependencies.deleteProductController,
    };
  }

  return dependencies;
}

export default createProductRouter;