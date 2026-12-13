import { Product, isProduct } from '../models/Product';

export type ListProductsResult = Product[];
export type ListProductsExecutor = () => Promise<ListProductsResult>;

/**
 * Puerto de entrada para consultar el catálogo sin acoplar el adaptador HTTP
 * a la implementación concreta del caso de uso.
 */
export interface ListProductsPort {
  execute(): Promise<ListProductsResult>;
}

export function isListProductsPort(value: unknown): value is ListProductsPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { execute?: unknown };
  return typeof candidate.execute === 'function';
}

export function isProductList(value: unknown): value is Product[] {
  return Array.isArray(value) && value.every((item) => isProduct(item));
}

export async function executeListProducts(
  port: ListProductsPort
): Promise<ListProductsResult> {
  return port.execute();
}