// TODO(reto): archivo stubbeado; implementa los cuerpos.
import express, { Express, NextFunction, Request, Response } from 'express';
import { CreateProduct } from './application/products/CreateProduct';
import { DeleteProduct } from './application/products/DeleteProduct';
import { ListProducts } from './application/products/ListProducts';
import { UpdateProduct } from './application/products/UpdateProduct';
import { Product } from './domain/models/Product';
import { ProductRepository } from './domain/ports/ProductRepository';
import { CreateProductController } from './infrastructure/http/controllers/CreateProductController';
import { DeleteProductController } from './infrastructure/http/controllers/DeleteProductController';
import { ListProductsController } from './infrastructure/http/controllers/ListProductsController';
import { UpdateProductController } from './infrastructure/http/controllers/UpdateProductController';
import { errorHandler } from './infrastructure/http/middlewares/errorHandler';
import {
  createProductRouter,
  ProductControllers,
} from './infrastructure/http/routes/productRoutes';
import { UuidGenerator } from './infrastructure/id/UuidGenerator';
import { CachedProductRepository } from './infrastructure/persistence/CachedProductRepository';
import { InMemoryProductRepository } from './infrastructure/persistence/InMemoryProductRepository';

export interface HealthResponse {
  status: string;
}

export interface ApplicationOptions {
  seedProducts?: Product[];
  corsOrigin?: string;
}

export interface CatalogComposition {
  repository: ProductRepository;
  controllers: ProductControllers;
}

const JSON_BODY_LIMIT = '1mb';

function cloneSeed(products: Product[]): Product[] {
  return products.map((product) => ({
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
  }));
}

/**
 * Composición manual del catálogo: los adaptadores de salida se crean aquí y
 * se inyectan por constructor en los casos de uso y en los controladores.
 */
export function createCatalogComposition(
  seedProducts: Product[] = []
): CatalogComposition {
  throw new Error('TODO(reto): createCatalogComposition');
}

function httpDefaults(allowedOrigin: string) {
  return (request: Request, response: Response, next: NextFunction): void => {
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('X-Frame-Options', 'DENY');
    response.setHeader('Referrer-Policy', 'no-referrer');
    response.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    response.setHeader('Vary', 'Origin');
    response.setHeader(
      'Access-Control-Allow-Methods',
      'GET,POST,PUT,DELETE,OPTIONS'
    );
    response.setHeader(
      'Access-Control-Allow-Headers',
      'Content-Type,Authorization'
    );

    if (request.method === 'OPTIONS') {
      response.status(204).end();
      return;
    }

    next();
  };
}

function routeNotFound(request: Request, response: Response): void {
  response.status(404).json({
    code: 'ROUTE_NOT_FOUND',
    message: `No route matches ${request.method} ${request.originalUrl}.`,
  });
}

export function createApplication(options: ApplicationOptions = {}): Express {
  const app = express();
  const composition = createCatalogComposition(options.seedProducts ?? []);
  const allowedOrigin = options.corsOrigin ?? '*';

  app.disable('x-powered-by');
  app.use(httpDefaults(allowedOrigin));
  app.use(express.json({ limit: JSON_BODY_LIMIT }));

  app.get('/health', (_request: Request, response: Response) => {
    const health: HealthResponse = { status: 'ok' };
    response.status(200).json(health);
  });

  app.use(
    '/products',
    createProductRouter({
      listProductsController: composition.controllers.listProducts,
      createProductController: composition.controllers.createProduct,
      updateProductController: composition.controllers.updateProduct,
      deleteProductController: composition.controllers.deleteProduct,
    })
  );

  app.use(routeNotFound);
  app.use(errorHandler);

  return app;
}

export const createApp = createApplication;
export const app = createApplication();

export default app;