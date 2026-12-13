import { NextFunction, Request, Response } from 'express';
import { CreateProduct } from '../application/products/CreateProduct';
import {
  DuplicateProductError,
  ValidationError,
} from '../domain/errors/DomainErrors';
import { CreateProductInput } from '../domain/models/CreateProductInput';
import { Product, normalizeProductName } from '../domain/models/Product';
import { CreateProductPort } from '../domain/ports/CreateProductPort';
import { IdGenerator } from '../domain/ports/IdGenerator';
import { ProductRepository } from '../domain/ports/ProductRepository';
import { CreateProductController } from '../infrastructure/http/controllers/CreateProductController';
import { errorHandler } from '../infrastructure/http/middlewares/errorHandler';

interface ResponseDouble {
  status: jest.Mock;
  json: jest.Mock;
  headersSent: boolean;
}

function createResponseDouble(): ResponseDouble {
  const response: ResponseDouble = {
    status: jest.fn(),
    json: jest.fn(),
    headersSent: false,
  };

  response.status.mockReturnValue(response);
  response.json.mockReturnValue(response);

  return response;
}

function asResponse(response: ResponseDouble): Response {
  return response as unknown as Response;
}

function asNextFunction(next: jest.Mock): NextFunction {
  return next as unknown as NextFunction;
}

function createRepositoryDouble(): jest.Mocked<ProductRepository> {
  return {
    findAll: jest.fn(),
    findById: jest.fn(),
    findByName: jest.fn(),
    save: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
}

function createIdGeneratorDouble(id: string): IdGenerator {
  return {
    generate: jest.fn().mockReturnValue(id),
  } as unknown as IdGenerator;
}

function responseBody(response: ResponseDouble): Record<string, unknown> {
  return response.json.mock.calls[0][0] as Record<string, unknown>;
}

describe('CreateProductController', () => {
  const input: CreateProductInput = {
    name: 'Teclado mecánico',
    price: 120,
    stock: 4,
  };

  const createdProduct: Product = {
    id: 'product-1',
    name: 'teclado mecánico',
    price: 120,
    stock: 4,
  };

  it('returns_201_with_created_product', async () => {
    const port: jest.Mocked<CreateProductPort> = {
      execute: jest.fn().mockResolvedValue(createdProduct),
    };
    const controller = new CreateProductController(port);
    const response = createResponseDouble();
    const next = jest.fn();
    const request = { body: input } as Request;

    await controller.handle(request, asResponse(response), asNextFunction(next));

    expect(port.execute).toHaveBeenCalledWith(input);
    expect(response.status).toHaveBeenCalledWith(201);
    expect(response.json).toHaveBeenCalledWith(createdProduct);
    expect(next).not.toHaveBeenCalled();
  });

  it('forwards_usecase_rejection_to_next', async () => {
    const failure = new ValidationError('Entrada inválida');
    const port: jest.Mocked<CreateProductPort> = {
      execute: jest.fn().mockRejectedValue(failure),
    };
    const controller = new CreateProductController(port);
    const response = createResponseDouble();
    const next = jest.fn();
    const request = { body: input } as Request;

    await controller.handle(request, asResponse(response), asNextFunction(next));

    expect(next).toHaveBeenCalledWith(failure);
    expect(response.status).not.toHaveBeenCalled();
    expect(response.json).not.toHaveBeenCalled();
  });
});

describe('CreateProduct', () => {
  const validInput: CreateProductInput = {
    name: 'Mouse inalámbrico',
    price: 80,
    stock: 3,
  };

  it('creates_valid_product_with_zero_price', async () => {
    const repository = createRepositoryDouble();
    const idGenerator = createIdGeneratorDouble('generated-id');
    const useCase = new CreateProduct(repository, idGenerator);

    repository.findByName.mockResolvedValue(null);
    repository.save.mockImplementation(async (product: Product) => ({
      ...product,
    }));

    const result = await useCase.execute({
      name: '  Teclado   Mecánico  ',
      price: 0,
      stock: 8,
    });

    expect(repository.findByName).toHaveBeenCalledWith('teclado mecánico');
    expect(repository.save).toHaveBeenCalledWith({
      id: 'generated-id',
      name: 'teclado mecánico',
      price: 0,
      stock: 8,
    });
    expect(result).toEqual({
      id: 'generated-id',
      name: 'teclado mecánico',
      price: 0,
      stock: 8,
    });
  });

  it('rejects_negative_price', async () => {
    const repository = createRepositoryDouble();
    const useCase = new CreateProduct(
      repository,
      createIdGeneratorDouble('generated-id')
    );

    await expect(
      useCase.execute({ ...validInput, price: -0.01 })
    ).rejects.toBeInstanceOf(ValidationError);

    expect(repository.save).not.toHaveBeenCalled();
  });

  it('rejects_blank_name', async () => {
    const repository = createRepositoryDouble();
    const useCase = new CreateProduct(
      repository,
      createIdGeneratorDouble('generated-id')
    );

    await expect(
      useCase.execute({ ...validInput, name: '     ' })
    ).rejects.toBeInstanceOf(ValidationError);

    expect(repository.findByName).not.toHaveBeenCalled();
    expect(repository.save).not.toHaveBeenCalled();
  });

  it('rejects_duplicate_normalized_name', async () => {
    const repository = createRepositoryDouble();
    const useCase = new CreateProduct(
      repository,
      createIdGeneratorDouble('generated-id')
    );
    const existingProduct: Product = {
      id: 'existing-id',
      name: '  MOUSE   INALÁMBRICO ',
      price: 90,
      stock: 2,
    };

    repository.findByName.mockImplementation(async (name: string) => {
      const matches =
        normalizeProductName(name) ===
        normalizeProductName(existingProduct.name);

      return matches ? { ...existingProduct } : null;
    });

    await expect(useCase.execute(validInput)).rejects.toBeInstanceOf(
      DuplicateProductError
    );

    expect(repository.save).not.toHaveBeenCalled();
  });

  it('propagates_duplicate_lookup_failure', async () => {
    const repository = createRepositoryDouble();
    const useCase = new CreateProduct(
      repository,
      createIdGeneratorDouble('generated-id')
    );
    const failure = new Error('Fallo de lectura del repositorio');

    repository.findByName.mockRejectedValue(failure);

    await expect(useCase.execute(validInput)).rejects.toBe(failure);

    expect(repository.save).not.toHaveBeenCalled();
  });
});

describe('errorHandler', () => {
  it('maps_validation_error_to_400', () => {
    const response = createResponseDouble();
    const next = jest.fn();
    const error = new ValidationError('El nombre es obligatorio');

    errorHandler(error, {} as Request, asResponse(response), asNextFunction(next));

    const body = responseBody(response);

    expect(response.status).toHaveBeenCalledWith(400);
    expect(body.code).toBe('VALIDATION_ERROR');
    expect(typeof body.message).toBe('string');
  });

  it('maps_duplicate_product_error_to_409', () => {
    const response = createResponseDouble();
    const next = jest.fn();
    const error = new DuplicateProductError('Producto duplicado');

    errorHandler(error, {} as Request, asResponse(response), asNextFunction(next));

    expect(response.status).toHaveBeenCalledWith(409);
    expect(responseBody(response).code).toBe('DUPLICATE_PRODUCT');
  });

  it('maps_malformed_json_to_400', () => {
    const response = createResponseDouble();
    const next = jest.fn();
    const error = Object.assign(new SyntaxError('Unexpected token'), {
      status: 400,
      type: 'entity.parse.failed',
      body: '{"name":',
    });

    errorHandler(error, {} as Request, asResponse(response), asNextFunction(next));

    expect(response.status).toHaveBeenCalledWith(400);
    expect(responseBody(response).code).toBe('INVALID_JSON');
  });

  it('maps_unknown_error_to_safe_500', () => {
    const response = createResponseDouble();
    const next = jest.fn();
    const error = new Error('database password=secret');

    errorHandler(error, {} as Request, asResponse(response), asNextFunction(next));

    const body = responseBody(response);

    expect(response.status).toHaveBeenCalledWith(500);
    expect(body).toEqual({
      code: 'INTERNAL_ERROR',
      message: 'Error interno del servidor',
    });
    expect(JSON.stringify(body)).not.toContain('secret');
    expect(JSON.stringify(body)).not.toContain('stack');
  });
});