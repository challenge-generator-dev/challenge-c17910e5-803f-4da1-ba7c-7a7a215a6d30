// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product } from '../../domain/models/Product';
import { ProductRepository } from '../../domain/ports/ProductRepository';

interface CatalogCacheEntry {
  readonly products: Product[];
  readonly expiresAt: number;
}

/**
 * Decorador de caché para el puerto de persistencia. Solo memoiza la lectura
 * completa del catálogo y delega el resto de operaciones sin alterar su
 * semántica. Las escrituras invalidan la entrada únicamente cuando el
 * repositorio interno confirma la operación, de modo que una lectura posterior
 * vuelve a observar el estado persistido.
 */
export class CachedProductRepository implements ProductRepository {
  private static readonly DEFAULT_TTL_MS = 30_000;

  private catalogCache: CatalogCacheEntry | null = null;

  constructor(
    private readonly repository: ProductRepository,
    private readonly ttlMs: number = CachedProductRepository.DEFAULT_TTL_MS
  ) {}

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(id: string): Promise<Product | null> {
    return this.repository.findById(id);
  }

  async findByName(name: string): Promise<Product | null> {
    throw new Error('TODO(reto): findByName');
  }

  async save(product: Product): Promise<Product> {
    throw new Error('TODO(reto): save');
  }

  async update(product: Product): Promise<Product> {
    const updated = await this.repository.update(product);
    this.invalidateCatalog();
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    const deleted = await this.repository.delete(id);

    if (deleted) {
      this.invalidateCatalog();
    }

    return deleted;
  }

  private invalidateCatalog(): void {
    this.catalogCache = null;
  }

  private copyAll(products: Product[]): Product[] {
    return products.map((product) => ({ ...product }));
  }
}