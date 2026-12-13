export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export type ProductId = Product['id'];

/**
 * Centraliza la comparación de nombres para que creación, actualización
 * y persistencia apliquen exactamente la misma regla de unicidad.
 */
export function normalizeProductName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

export const normalizeName = normalizeProductName;

export function areProductNamesEqual(left: string, right: string): boolean {
  return normalizeProductName(left) === normalizeProductName(right);
}

export function cloneProduct(product: Product): Product {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
  };
}

export const copyProduct = cloneProduct;

export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    typeof candidate.stock === 'number' &&
    Number.isInteger(candidate.stock)
  );
}