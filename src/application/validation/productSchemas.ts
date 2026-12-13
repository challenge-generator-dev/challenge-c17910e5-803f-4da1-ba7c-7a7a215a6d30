import { z } from 'zod';
import { CreateProductInput } from '../../domain/models/CreateProductInput';
import { UpdateProductInput } from '../../domain/models/UpdateProductInput';

export const productValidationMessages = {
  nameRequired: 'The product name is required.',
  nameString: 'The product name must be a string.',
  nameEmpty: 'The product name must not be empty.',
  priceRequired: 'The product price is required.',
  priceNumber: 'The product price must be a number.',
  priceFinite: 'The product price must be a finite number.',
  priceNegative: 'The product price must be greater than or equal to zero.',
  stockRequired: 'The product stock is required.',
  stockNumber: 'The product stock must be a number.',
  stockInteger: 'The product stock must be an integer.',
  stockNegative: 'The product stock must be greater than or equal to zero.',
  emptyUpdate: 'At least one product field must be provided for update.',
} as const;

/**
 * El nombre se recorta durante el parseo. La normalización de mayúsculas y
 * espacios internos pertenece al caso de uso que aplica la regla de unicidad.
 */
export const productNameSchema = z
  .string({
    required_error: productValidationMessages.nameRequired,
    invalid_type_error: productValidationMessages.nameString,
  })
  .trim()
  .min(1, productValidationMessages.nameEmpty);

export const productPriceSchema = z
  .number({
    required_error: productValidationMessages.priceRequired,
    invalid_type_error: productValidationMessages.priceNumber,
  })
  .finite(productValidationMessages.priceFinite)
  .nonnegative(productValidationMessages.priceNegative);

export const productStockSchema = z
  .number({
    required_error: productValidationMessages.stockRequired,
    invalid_type_error: productValidationMessages.stockNumber,
  })
  .int(productValidationMessages.stockInteger)
  .nonnegative(productValidationMessages.stockNegative);

/**
 * Esquema de entrada para POST /products. No transforma identificadores ni
 * aplica reglas que dependan del estado del repositorio.
 */
export const createProductSchema = z.object({
  name: productNameSchema,
  price: productPriceSchema,
  stock: productStockSchema,
});

/**
 * En una actualización todos los campos son opcionales, pero un objeto sin
 * ningún campo no representa una operación útil y se rechaza explícitamente.
 */
export const updateProductSchema = createProductSchema
  .partial()
  .refine(
    (value) =>
      value.name !== undefined ||
      value.price !== undefined ||
      value.stock !== undefined,
    {
      message: productValidationMessages.emptyUpdate,
    }
  );

export const createProductInputSchema = createProductSchema;
export const updateProductInputSchema = updateProductSchema;

export type CreateProductSchemaInput = z.input<typeof createProductSchema>;
export type CreateProductSchemaOutput = z.output<typeof createProductSchema>;
export type UpdateProductSchemaInput = z.input<typeof updateProductSchema>;
export type UpdateProductSchemaOutput = z.output<typeof updateProductSchema>;

export type ProductFieldErrors = Record<string, string[] | undefined>;

export interface ProductValidationIssue {
  field: string;
  code: string;
  message: string;
}

export function parseCreateProductInput(input: unknown): CreateProductInput {
  return createProductSchema.parse(input);
}

export function parseUpdateProductInput(input: unknown): UpdateProductInput {
  return updateProductSchema.parse(input);
}

export function safeParseCreateProductInput(input: unknown) {
  return createProductSchema.safeParse(input);
}

export function safeParseUpdateProductInput(input: unknown) {
  return updateProductSchema.safeParse(input);
}

/**
 * Convierte los issues de Zod en una estructura serializable para el cuerpo
 * uniforme de error, sin filtrar la instancia completa de la librería.
 */
export function mapProductValidationIssues(
  error: z.ZodError
): ProductValidationIssue[] {
  return error.issues.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.join('.') : 'body',
    code: issue.code,
    message: issue.message,
  }));
}

export function getCreateProductFieldErrors(
  error: z.ZodError
): ProductFieldErrors {
  return error.flatten().fieldErrors;
}

export function getUpdateProductFieldErrors(
  error: z.ZodError
): ProductFieldErrors {
  return error.flatten().fieldErrors;
}

export const productSchemas = {
  create: createProductSchema,
  update: updateProductSchema,
} as const;

export default productSchemas;