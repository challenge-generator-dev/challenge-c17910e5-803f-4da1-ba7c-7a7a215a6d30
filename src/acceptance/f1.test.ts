import { NextFunction, Request, Response } from 'express';
import { ListProducts } from '../application/products/ListProducts';
import { Product } from '../domain/models/Product';
import { ListProductsPort } from '../domain/ports/ListProductsPort';
import { ProductRepository } from '../domain/ports/ProductRepository';
import { ListProductsController } from '../infrastructure/http/controllers/ListProductsController';
import { InMemoryProductRepository } from '../infrastructure/persistence/InMemoryProductRepository';

const FIRST_PRODUCT: Product = {
  id: 'product-1',
  name: 'Mechanical Keyboard',
  price: 120,
  stock: 8,
};

const SECOND_PRODUCT: Product = {
  id: 'product-2',
  name: 'Wireless Mouse',
  price: 45.5,
  stock: 15,
};

function createResponseDouble(): {
  response: Response;
  status: jest.Mock;
  json: jest.Mock;
} {
  const status = jest.fn().mockReturnThis();
  const json = jest.fn();
  const response = { status, json } as unknown as Response;

  return { response, status, json };
}

function createRepositoryDouble(
  findAllImplementation: () => Promise<Product[]>
): ProductRepository {
  return {
    findAll: jest.fn(findAllImplementation),
    findById: jest.fn(),
    findByName: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
}

describe('ListProductsController', () => {
  it('returns_200_with_product_collection', async () => {
    const products = [FIRST_PRODUCT, SECOND_PRODUCT];
    const port: ListProductsPort = {
      execute: jest.fn().mockResolvedValue(products),
    };
    const controller = new ListProductsController(port);
    const { response, status, json } = createResponseDouble();
    const next: NextFunction = jest.fn();

    await controller.handle({} as Request, response, next);

    expect(status).toHaveBeenCalledWith(200);
    expect(json).toHaveBeenCalledWith(products);
    expect(next).not.toHaveBeenCalled();
  });

  it('forwards_usecase_failure_to_next', async () => {
    const error = new Error('catalog read failed');
    const port: ListProductsPort = {
      execute: jest.fn().mockRejectedValue(error),
    };
    const controller = new ListProductsController(port);
    const { response, status, json } = createResponseDouble();
    const next: NextFunction = jest.fn();

    await controller.handle({} as Request, response, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(error);
    expect(status).not.toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });
});

describe('ListProducts', () => {
  it('returns_all_products_from_repository', async () => {
    const products = [FIRST_PRODUCT, SECOND_PRODUCT];
    const repository = createRepositoryDouble(async () => products);
    const useCase = new ListProducts(repository);

    const result = await useCase.execute();

    expect(repository.findAll).toHaveBeenCalledTimes(1);
    expect(result).toEqual(products);
    expect(result.map((product) => product.id)).toEqual([
      'product-1',
      'product-2',
    ]);
  });

  it('propagates_repository_read_failure', async () => {
    const error = new Error('repository unavailable');
    const repository = createRepositoryDouble(async () => {
      throw error;
    });
    const useCase = new ListProducts(repository);

    await expect(useCase.execute()).rejects.toBe(error);
  });
});

describe('InMemoryProductRepository', () => {
  it('findAll_returns_seeded_products', async () => {
    const repository = new InMemoryProductRepository([
      FIRST_PRODUCT,
      SECOND_PRODUCT,
    ]);

    const result = await repository.findAll();

    expect(result).toEqual([FIRST_PRODUCT, SECOND_PRODUCT]);
  });

  it('findAll_returns_empty_array_for_empty_store', async () => {
    const repository = new InMemoryProductRepository();

    await expect(repository.findAll()).resolves.toEqual([]);
  });
});