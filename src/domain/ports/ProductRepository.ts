import { Product, ProductId } from '../models/Product';

export interface ProductReader {
  findAll(): Promise<Product[]>;
  findById(id: ProductId): Promise<Product | null>;
  findByName(name: string): Promise<Product | null>;
}

export interface ProductWriter {
  save(product: Product): Promise<Product>;
  update(product: Product): Promise<Product>;
  delete(id: ProductId): Promise<boolean>;
}

/**
 * Puerto de salida del dominio. Los adaptadores devuelven copias de las
 * entidades y resuelven la persistencia sin filtrar detalles al caso de uso.
 */
export interface ProductRepository extends ProductReader, ProductWriter {}

export type ProductRepositoryFactory = () => ProductRepository;
export type ProductCatalogSnapshot = ReadonlyArray<Product>;

export function isProductRepository(value: unknown): value is ProductRepository {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.findAll === 'function' &&
    typeof candidate.findById === 'function' &&
    typeof candidate.findByName === 'function' &&
    typeof candidate.save === 'function' &&
    typeof candidate.update === 'function' &&
    typeof candidate.delete === 'function'
  );
}