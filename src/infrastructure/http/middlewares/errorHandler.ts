// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response } from 'express';
import {
  DuplicateProductError,
  ProductNotFoundError,
  ValidationError,
} from '../../../domain/errors/DomainErrors';

interface ErrorResponseBody {
  code: string;
  message: string;
  details?: unknown;
}

const INTERNAL_ERROR_MESSAGE = 'Error interno del servidor';

/**
 * Último middleware de la cadena HTTP. Centraliza la traducción de errores y
 * evita que los fallos desconocidos expongan información de infraestructura.
 */
export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  throw new Error('TODO(reto): errorHandler');
}

function sendError(
  res: Response,
  status: number,
  code: string,
  message: string,
  details?: unknown
): void {
  const body: ErrorResponseBody = { code, message };

  if (details !== undefined) {
    body.details = details;
  }

  res.status(status).json(body);
}

function publicMessage(error: Error, fallback: string): string {
  return typeof error.message === 'string' && error.message.trim().length > 0
    ? error.message
    : fallback;
}

function readDetails(error: Error): unknown {
  return (error as Error & { details?: unknown }).details;
}

function isJsonParserError(error: unknown): boolean {
  return error instanceof SyntaxError;
}