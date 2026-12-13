export interface CreateProductInput {
  name: string;
  price: number;
  stock: number;
}

export type CreateProductField = keyof CreateProductInput;

/**
 * Verifica únicamente la forma del DTO. Las reglas de negocio y los mensajes
 * de validación se mantienen en la capa de aplicación.
 */
export function hasCreateProductInputShape(value: unknown): value is CreateProductInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    typeof candidate.stock === 'number' &&
    Number.isInteger(candidate.stock)
  );
}

export const isCreateProductInput = hasCreateProductInputShape;

export function cloneCreateProductInput(input: CreateProductInput): CreateProductInput {
  return {
    name: input.name,
    price: input.price,
    stock: input.stock,
  };
}