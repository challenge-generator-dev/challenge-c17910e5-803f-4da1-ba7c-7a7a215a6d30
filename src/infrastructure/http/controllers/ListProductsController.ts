// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response } from 'express';
import { ListProductsPort } from '../../../domain/ports/ListProductsPort';

/**
 * Adaptador de entrada para exponer el catálogo mediante HTTP.
 */
export class ListProductsController {
  constructor(private readonly listProducts: ListProductsPort) {}

  async handle(req: Request, res: Response, next: NextFunction): Promise<void> {
    throw new Error('TODO(reto): handle');
  }
}