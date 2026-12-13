import { Product } from '../models/Product';
import { UpdateProductInput } from '../models/UpdateProductInput';

export type UpdateProductResult = Product;

export type UpdateProductExecutor = (
  productId: string,
  input: UpdateProductInput
) => Promise<UpdateProductResult>;

/**
 * Puerto de entrada para modificar un producto existente. El adaptador HTTP
 * solo traduce la petición; la validación y las reglas de negocio permanecen
 * en el caso de uso que implementa este contrato.
 */
export interface UpdateProductPort {
  execute(
    productId: string,
    input: UpdateProductInput
  ): Promise<UpdateProductResult>;
}

export function isUpdateProductPort(value: unknown): value is UpdateProductPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { execute?: unknown };
  return typeof candidate.execute === 'function';
}

export async function executeUpdateProduct(
  port: UpdateProductPort,
  productId: string,
  input: UpdateProductInput
): Promise<UpdateProductResult> {
  return port.execute(productId, input);
}