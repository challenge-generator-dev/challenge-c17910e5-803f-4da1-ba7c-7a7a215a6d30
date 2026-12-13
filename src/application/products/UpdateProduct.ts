// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product, normalizeProductName } from '../../domain/models/Product';
import { UpdateProductInput } from '../../domain/models/UpdateProductInput';
import { ProductRepository } from '../../domain/ports/ProductRepository';
import { UpdateProductPort } from '../../domain/ports/UpdateProductPort';
import {
  DuplicateProductError,
  ProductNotFoundError,
  ValidationError,
} from '../../domain/errors/DomainErrors';
import { updateProductSchema } from '../validation/productSchemas';

interface UpdateSchemaLike {
  safeParse?: (value: unknown) => { success: boolean; error?: unknown };
  parse?: (value: unknown) => unknown;
}

/**
 * Caso de uso de actualización parcial. La existencia del producto y la
 * unicidad del nombre se comprueban antes de delegar la escritura al puerto.
 */
export class UpdateProduct implements UpdateProductPort {
  constructor(private readonly repository: ProductRepository) {}

  async execute(id: string, input: UpdateProductInput): Promise<Product> {
    throw new Error('TODO(reto): execute');
  }

  private validateId(id: string): string {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new ValidationError('A valid product id is required');
    }

    return id;
  }

  private validateChanges(input: UpdateProductInput): UpdateProductInput {
    if (typeof input !== 'object' || input === null || Array.isArray(input)) {
      throw new ValidationError('The product update must be an object');
    }

    const candidate = input as unknown as Record<string, unknown>;
    const hasChanges =
      candidate.name !== undefined ||
      candidate.price !== undefined ||
      candidate.stock !== undefined;

    if (!hasChanges) {
      throw new ValidationError('At least one product field must be provided');
    }

    this.assertSharedSchema(input);

    const changes: UpdateProductInput = {};

    if (candidate.name !== undefined) {
      const name = candidate.name;

      if (typeof name !== 'string') {
        throw new ValidationError('Product name must be a string');
      }

      const normalizedName = normalizeProductName(name);

      if (normalizedName.length === 0) {
        throw new ValidationError('Product name cannot be empty');
      }

      changes.name = normalizedName;
    }

    if (candidate.price !== undefined) {
      const price = candidate.price;

      if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
        throw new ValidationError(
          'Product price must be a finite number greater than or equal to zero'
        );
      }

      changes.price = price;
    }

    if (candidate.stock !== undefined) {
      const stock = candidate.stock;

      if (typeof stock !== 'number' || !Number.isInteger(stock) || stock < 0) {
        throw new ValidationError(
          'Product stock must be an integer greater than or equal to zero'
        );
      }

      changes.stock = stock;
    }

    return changes;
  }

  private assertSharedSchema(input: UpdateProductInput): void {
    const schema = updateProductSchema as unknown as UpdateSchemaLike;

    if (typeof schema.safeParse === 'function') {
      const result = schema.safeParse(input);

      if (!result.success) {
        throw new ValidationError(this.schemaMessage(result.error));
      }

      return;
    }

    if (typeof schema.parse === 'function') {
      try {
        schema.parse(input);
      } catch {
        throw new ValidationError('The product update is invalid');
      }
    }
  }

  private schemaMessage(error: unknown): string {
    if (typeof error === 'object' && error !== null && 'issues' in error) {
      const issues = (error as { issues?: unknown }).issues;

      if (Array.isArray(issues) && issues.length > 0) {
        const firstIssue = issues[0] as { message?: unknown };

        if (typeof firstIssue.message === 'string') {
          return firstIssue.message;
        }
      }
    }

    return 'The product update is invalid';
  }
}