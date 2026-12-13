// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response } from 'express';
import { DeleteProductPort } from '../../../domain/ports/DeleteProductPort';

/**
 * Adaptador de entrada para DELETE /products/:id.
 *
 * El controlador no decide si el producto existe ni cómo se persiste el
 * borrado: extrae el identificador de la ruta, delega la operación en el
 * puerto de entrada y traduce el resultado exitoso a un 204 sin cuerpo.
 * Cualquier rechazo del caso de uso se entrega a next para que el
 * middleware centralizado construya la respuesta de error.
 */
export class DeleteProductController {
  constructor(private readonly deleteProduct: DeleteProductPort) {}

  async handle(req: Request, res: Response, next: NextFunction): Promise<void> {
    throw new Error('TODO(reto): handle');
  }

  private extractProductId(req: Request): string {
    const rawId: unknown = req.params.id;

    if (typeof rawId !== 'string' || rawId.trim().length === 0) {
      return '';
    }

    return rawId;
  }
}