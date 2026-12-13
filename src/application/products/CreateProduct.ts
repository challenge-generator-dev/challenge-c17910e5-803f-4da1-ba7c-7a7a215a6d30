// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DuplicateProductError, ValidationError } from '../../domain/errors/DomainErrors';
import { CreateProductInput } from '../../domain/models/CreateProductInput';
import { Product, normalizeProductName } from '../../domain/models/Product';
import { CreateProductPort } from '../../domain/ports/CreateProductPort';
import { IdGenerator } from '../../domain/ports/IdGenerator';
import { ProductRepository } from '../../domain/ports/ProductRepository';
import { createProductSchema } from '../validation/productSchemas';

const INVALID_PRODUCT_MESSAGE = 'Los datos del producto no son válidos';

/**
 * Caso de uso de creación. Garantiza que solo llegan al repositorio productos
 * con datos válidos y un nombre que todavía no existe en el catálogo.
 */
export class CreateProduct implements CreateProductPort {
  constructor(
    private readonly repository: ProductRepository,
    private readonly idGenerator: IdGenerator
  ) {}

  async execute(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): execute');
  }

  private validateAndNormalizeName(name: unknown): string {
    throw new Error('TODO(reto): validateAndNormalizeName');
  }

  private validatePrice(price: unknown): number {
    throw new Error('TODO(reto): validatePrice');
  }

  private validateStock(stock: unknown): number {
    throw new Error('TODO(reto): validateStock');
  }

  private validateAgainstSharedSchema(input: CreateProductInput): void {
    throw new Error('TODO(reto): validateAgainstSharedSchema');
  }
}