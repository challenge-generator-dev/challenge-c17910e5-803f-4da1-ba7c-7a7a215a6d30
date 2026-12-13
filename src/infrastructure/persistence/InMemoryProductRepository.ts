// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product, normalizeProductName } from '../../domain/models/Product';
import { ProductRepository } from '../../domain/ports/ProductRepository';

/**
 * Adaptador de persistencia en memoria. Conserva el orden de inserción y
 * entrega copias para que los consumidores no muten el estado almacenado.
 */
export class InMemoryProductRepository implements ProductRepository {
  private readonly productsById = new Map<string, Product>();

  constructor(seed: Product[] = []) {
    for (const product of seed) {
      this.productsById.set(product.id, this.copy(product));
    }
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async findByName(name: string): Promise<Product | null> {
    throw new Error('TODO(reto): findByName');
  }

  async save(product: Product): Promise<Product> {
    throw new Error('TODO(reto): save');
  }

  async update(product: Product): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<boolean> {
    throw new Error('TODO(reto): delete');
  }

  private copy(product: Product): Product {
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
    };
  }
}