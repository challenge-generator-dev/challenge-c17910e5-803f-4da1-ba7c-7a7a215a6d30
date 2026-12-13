import { ProductId } from '../models/Product';

export type DeleteProductResult = void;

export type DeleteProductExecutor = (
  productId: ProductId
) => Promise<DeleteProductResult>;

/**
 * Puerto de entrada para eliminar productos por identificador. La ausencia
 * del producto se comunica mediante el error de dominio correspondiente y
 * una eliminación exitosa no necesita devolver una representación al cliente.
 */
export interface DeleteProductPort {
  execute(productId: ProductId): Promise<DeleteProductResult>;
}

export function isDeleteProductPort(value: unknown): value is DeleteProductPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { execute?: unknown };
  return typeof candidate.execute === 'function';
}

export async function executeDeleteProduct(
  port: DeleteProductPort,
  productId: ProductId
): Promise<DeleteProductResult> {
  return port.execute(productId);
}