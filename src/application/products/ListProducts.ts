// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product } from '../../domain/models/Product';
import { ListProductsPort } from '../../domain/ports/ListProductsPort';
import { ProductRepository } from '../../domain/ports/ProductRepository';

/**
 * Caso de uso de lectura del catálogo. La persistencia permanece detrás
 * del puerto de salida y cualquier fallo se propaga al adaptador llamador.
 */
export class ListProducts implements ListProductsPort {
  constructor(private readonly repository: ProductRepository) {}

  async execute(): Promise<Product[]> {
    throw new Error('TODO(reto): execute');
  }
}