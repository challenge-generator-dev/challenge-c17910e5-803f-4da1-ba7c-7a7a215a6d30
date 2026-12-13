// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product } from '../models/Product';
import {
  CreateProductInput,
  hasCreateProductInputShape,
} from '../models/CreateProductInput';

export type CreateProductResult = Product;
export type CreateProductExecutor = (
  input: CreateProductInput
) => Promise<CreateProductResult>;

/**
 * Puerto de entrada para crear productos. El controlador depende de este
 * contrato y el caso de uso conserva la validación y las reglas de negocio.
 */
export interface CreateProductPort {
  execute(input: CreateProductInput): Promise<CreateProductResult>;
}

export function isCreateProductPort(value: unknown): value is CreateProductPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { execute?: unknown };
  return typeof candidate.execute === 'function';
}

export function canExecuteCreateProduct(
  port: unknown,
  input: unknown
): port is CreateProductPort {
  throw new Error('TODO(reto): canExecuteCreateProduct');
}

export async function executeCreateProduct(
  port: CreateProductPort,
  input: CreateProductInput
): Promise<CreateProductResult> {
  return port.execute(input);
}