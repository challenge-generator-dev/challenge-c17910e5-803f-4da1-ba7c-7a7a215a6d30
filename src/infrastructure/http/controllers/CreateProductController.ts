// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response } from 'express';
import { CreateProductInput } from '../../../domain/models/CreateProductInput';
import { CreateProductPort } from '../../../domain/ports/CreateProductPort';

/**
 * Adaptador de entrada para POST /products. La validación y las reglas de
 * negocio permanecen en el caso de uso; este componente solo traduce HTTP.
 */
export class CreateProductController {
  constructor(private readonly createProduct: CreateProductPort) {}

  async handle(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    throw new Error('TODO(reto): handle');
  }
}