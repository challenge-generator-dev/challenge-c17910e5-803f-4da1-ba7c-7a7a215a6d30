/**
 * Puerto de salida para generar identificadores de productos. Aislar esta
 * responsabilidad permite sustituir el generador real por uno determinista
 * durante las pruebas del caso de uso.
 */
export interface IdGenerator {
  generate(): string;
}

export type IdGeneratorFactory = () => IdGenerator;

export function isIdGenerator(value: unknown): value is IdGenerator {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { generate?: unknown };
  return typeof candidate.generate === 'function';
}

export function generateProductId(generator: IdGenerator): string {
  return generator.generate();
}