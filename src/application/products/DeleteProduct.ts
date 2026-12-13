// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductRepository } from '../../domain/ports/ProductRepository';
import { DeleteProductPort } from '../../domain/ports/DeleteProductPort';
import {
  ProductNotFoundError,
  ValidationError,
} from '../../domain/errors/DomainErrors';

/**
 * Caso de uso de eliminación. El repositorio informa si el identificador
 * existía y el caso de uso traduce una ausencia al error de dominio tipado.
 */
export class DeleteProduct implements DeleteProductPort {
  constructor(private readonly repository: ProductRepository) {}

  async execute(id: string): Promise<void> {
    throw new Error('TODO(reto): execute');
  }

  private validateId(id: string): string {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new ValidationError('A valid product id is required');
    }

    return id;
  }
}