export interface UpdateProductInput {
  name?: string;
  price?: number;
  stock?: number;
}

export type UpdatableProductField = keyof UpdateProductInput;

/**
 * Un campo ausente conserva su valor actual; undefined nunca representa
 * una instrucción para borrar o reemplazar un atributo del producto.
 */
export function hasProductUpdates(input: UpdateProductInput): boolean {
  return input.name !== undefined || input.price !== undefined || input.stock !== undefined;
}

export function hasUpdateProductInputShape(value: unknown): value is UpdateProductInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  const validName = candidate.name === undefined || typeof candidate.name === 'string';
  const validPrice =
    candidate.price === undefined ||
    (typeof candidate.price === 'number' && Number.isFinite(candidate.price));
  const validStock =
    candidate.stock === undefined ||
    (typeof candidate.stock === 'number' && Number.isInteger(candidate.stock));

  return validName && validPrice && validStock;
}

export const isUpdateProductInput = hasUpdateProductInputShape;

export function cloneUpdateProductInput(input: UpdateProductInput): UpdateProductInput {
  const copy: UpdateProductInput = {};

  if (input.name !== undefined) {
    copy.name = input.name;
  }

  if (input.price !== undefined) {
    copy.price = input.price;
  }

  if (input.stock !== undefined) {
    copy.stock = input.stock;
  }

  return copy;
}