// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response } from 'express';

import { UpdateProductInput } from '../../../domain/models/UpdateProductInput';
import { UpdateProductPort } from '../../../domain/ports/UpdateProductPort';

interface UpdateProductRouteParams {
  id: string;
}

type UpdateProductHttpRequest = Request & {
  params: UpdateProductRouteParams;
  body: UpdateProductInput;
};

/**
 * Adaptador HTTP para PUT /products/:id.
 *
 * Traduce la petición a la firma del puerto de actualización y entrega el
 * producto resultante con 200. La validación, la búsqueda y las reglas de
 * negocio pertenecen al caso de uso; cualquier rechazo se reenvía a next.
 */
export class UpdateProductController {
  constructor(private readonly updateProduct: UpdateProductPort) {}

  async handle(
    request: UpdateProductHttpRequest,
    response: Response,
    next: NextFunction
  ): Promise<void> {
    throw new Error('TODO(reto): handle');
  }

  private extractProductId(request: Request): string {
    const rawId: unknown = request.params.id;

    if (typeof rawId !== 'string' || rawId.trim().length === 0) {
      return '';
    }

    return rawId;
  }
}