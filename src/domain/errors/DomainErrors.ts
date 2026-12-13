/**
 * Códigos estables que el adaptador HTTP puede exponer sin revelar detalles
 * internos de la implementación.
 */
export const DomainErrorCodes = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  DUPLICATE_PRODUCT: 'DUPLICATE_PRODUCT',
  PRODUCT_NOT_FOUND: 'PRODUCT_NOT_FOUND',
} as const;

export type DomainErrorCode =
  (typeof DomainErrorCodes)[keyof typeof DomainErrorCodes];

/**
 * Base de los errores esperados del negocio. Permite que el manejador
 * centralizado distinga estos fallos de los errores técnicos desconocidos.
 */
export class DomainError extends Error {
  public readonly code: string;
  public readonly details?: unknown;
  public readonly statusCode: number;
  public readonly httpStatus: number;

  constructor(
    message: string,
    code: string,
    details?: unknown,
    statusCode: number = 500
  ) {
    super(message);
    this.name = new.target.name;
    this.code = code;
    this.details = details;
    this.statusCode = statusCode;
    this.httpStatus = statusCode;

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, new.target);
    }
  }

  public toJSON(): {
    code: string;
    message: string;
    details?: unknown;
  } {
    const body: { code: string; message: string; details?: unknown } = {
      code: this.code,
      message: this.message,
    };

    if (this.details !== undefined) {
      body.details = this.details;
    }

    return body;
  }
}

/**
 * Representa una entrada que no cumple las reglas del catálogo. Los detalles
 * pueden contener los issues producidos por el esquema de validación.
 */
export class ValidationError extends DomainError {
  constructor(
    message: string = 'The product input is invalid.',
    details?: unknown
  ) {
    super(message, DomainErrorCodes.VALIDATION_ERROR, details, 400);
  }
}

/**
 * Se produce cuando el nombre normalizado ya pertenece a otro producto.
 */
export class DuplicateProductError extends DomainError {
  public readonly productName: string;

  constructor(productName: string, details?: unknown) {
    const normalizedName =
      typeof productName === 'string' ? productName.trim() : '';
    const safeName = normalizedName.length > 0 ? normalizedName : 'unknown';

    super(
      `A product with the name "${safeName}" already exists.`,
      DomainErrorCodes.DUPLICATE_PRODUCT,
      details ?? { name: safeName },
      409
    );

    this.productName = safeName;
  }
}

/**
 * Se produce cuando una operación referencia un identificador inexistente.
 */
export class ProductNotFoundError extends DomainError {
  public readonly productId: string;

  constructor(productId: string, details?: unknown) {
    const safeId =
      typeof productId === 'string' && productId.trim().length > 0
        ? productId.trim()
        : 'unknown';

    super(
      `The product with id "${safeId}" was not found.`,
      DomainErrorCodes.PRODUCT_NOT_FOUND,
      details ?? { id: safeId },
      404
    );

    this.productId = safeId;
  }

  public static byName(productName: string): ProductNotFoundError {
    const safeName =
      typeof productName === 'string' && productName.trim().length > 0
        ? productName.trim()
        : 'unknown';

    return new ProductNotFoundError(safeName, { name: safeName });
  }
}

export function isDomainError(error: unknown): error is DomainError {
  return error instanceof DomainError;
}

export function getDomainErrorStatus(error: unknown): number {
  return isDomainError(error) ? error.statusCode : 500;
}

export const DuplicateProductNameError = DuplicateProductError;
export const ProductValidationError = ValidationError;
export const ProductDoesNotExistError = ProductNotFoundError;