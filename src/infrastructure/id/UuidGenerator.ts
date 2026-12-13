import { randomUUID } from 'crypto';

import { IdGenerator } from '../../domain/ports/IdGenerator';

/**
 * Adaptador de salida que delega la creación de identificadores en la
 * implementación UUID v4 del runtime de Node.js.
 */
export class UuidGenerator implements IdGenerator {
  private readonly factory: () => string;

  constructor(factory: () => string = randomUUID) {
    this.factory = factory;
  }

  generate(): string {
    return this.createIdentifier();
  }

  private createIdentifier(): string {
    const identifier = this.factory();

    if (typeof identifier !== 'string' || identifier.trim().length === 0) {
      throw new Error('UUID generation returned an empty identifier');
    }

    return identifier;
  }
}