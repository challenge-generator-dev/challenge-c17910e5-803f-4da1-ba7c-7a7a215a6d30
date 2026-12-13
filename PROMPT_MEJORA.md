# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/infrastructure/http/controllers/ListProductsController.ts` — La pieza p1 (Adaptación HTTP de consultas y delegación de errores, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/products/ListProducts.ts` — La pieza p2 (Caso de uso de lectura y propagación explícita de fallos, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/InMemoryProductRepository.ts` — La pieza p3 (Persistencia en memoria detrás de un puerto de aplicación, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/controllers/CreateProductController.ts` — La pieza p4 (Adaptación HTTP de comandos sin duplicar reglas de negocio, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/products/CreateProduct.ts` — La pieza p5 (Validación de entradas, normalización y regla de unicidad, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/middlewares/errorHandler.ts` — La pieza p6 (Mapeo centralizado y seguro de errores a respuestas HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/controllers/UpdateProductController.ts` — absorbida: fuga de la pieza p1
- `src/infrastructure/http/controllers/DeleteProductController.ts` — absorbida: fuga de la pieza p1
- `src/application/products/UpdateProduct.ts` — absorbida: fuga de la pieza p2
- `src/application/products/DeleteProduct.ts` — absorbida: fuga de la pieza p2
- `src/app.ts` — absorbida: fuga de la pieza p2
- `src/infrastructure/persistence/CachedProductRepository.ts` — absorbida: fuga de la pieza p3
- `src/domain/ports/CreateProductPort.ts` — absorbida: fuga de la pieza p5

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores (corrida e2e matriz-5)

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Exposición del catálogo de productos a través de endpoints REST
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición y exposición de productos — objetivo: Exponer los productos a través de un endpoint REST — entregable (NO resolver): Endpoint REST que lista todos los productos.
- Fase 2: Validación de entradas — objetivo: Validar que los nombres de los productos no sean duplicados y que los precios no sean negativos — entregable (NO resolver): Endpoint REST que valida las entradas y maneja los errores de manera centralizada.
- Fase 3: Optimización y refactorización — objetivo: Optimizar y refactorizar el código para mejorar la eficiencia y mantenibilidad — entregable (NO resolver): Repositorio decorado con caché en memoria y expiración para los listados, integrado en la composición de la aplicación sin cambiar los endpoints, las validaciones ni el contrato de errores.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/cors": "2.8.19",
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "tsx": "4.23.16",
    "zod": "3.25.76"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/models/Product.ts ===
export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export type ProductId = Product['id'];

/**
 * Centraliza la comparación de nombres para que creación, actualización
 * y persistencia apliquen exactamente la misma regla de unicidad.
 */
export function normalizeProductName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

export const normalizeName = normalizeProductName;

export function areProductNamesEqual(left: string, right: string): boolean {
  return normalizeProductName(left) === normalizeProductName(right);
}

export function cloneProduct(product: Product): Product {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
  };
}

export const copyProduct = cloneProduct;

export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    typeof candidate.stock === 'number' &&
    Number.isInteger(candidate.stock)
  );
}

// === ARCHIVO: src/domain/models/CreateProductInput.ts ===
export interface CreateProductInput {
  name: string;
  price: number;
  stock: number;
}

export type CreateProductField = keyof CreateProductInput;

/**
 * Verifica únicamente la forma del DTO. Las reglas de negocio y los mensajes
 * de validación se mantienen en la capa de aplicación.
 */
export function hasCreateProductInputShape(value: unknown): value is CreateProductInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    Number.isFinite(candidate.price) &&
    typeof candidate.stock === 'number' &&
    Number.isInteger(candidate.stock)
  );
}

export const isCreateProductInput = hasCreateProductInputShape;

export function cloneCreateProductInput(input: CreateProductInput): CreateProductInput {
  return {
    name: input.name,
    price: input.price,
    stock: input.stock,
  };
}

// === ARCHIVO: src/domain/models/UpdateProductInput.ts ===
export interface UpdateProductInput {
  name?: string;
  price?: number;
  stock?: number;
}

export type UpdatableProductField = keyof UpdateProductInput;

/**
 * Un campo ausente conserva su valor actual; undefined nunca representa
 * una instrucción para borrar o reemplazar un atributo del producto.
 */
export function hasProductUpdates(input: UpdateProductInput): boolean {
  return input.name !== undefined || input.price !== undefined || input.stock !== undefined;
}

export function hasUpdateProductInputShape(value: unknown): value is UpdateProductInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  const validName = candidate.name === undefined || typeof candidate.name === 'string';
  const validPrice =
    candidate.price === undefined ||
    (typeof candidate.price === 'number' && Number.isFinite(candidate.price));
  const validStock =
    candidate.stock === undefined ||
    (typeof candidate.stock === 'number' && Number.isInteger(candidate.stock));

  return validName && validPrice && validStock;
}

export const isUpdateProductInput = hasUpdateProductInputShape;

export function cloneUpdateProductInput(input: UpdateProductInput): UpdateProductInput {
  const copy: UpdateProductInput = {};

  if (input.name !== undefined) {
    copy.name = input.name;
  }

  if (input.price !== undefined) {
    copy.price = input.price;
  }

  if (input.stock !== undefined) {
    copy.stock = input.stock;
  }

  return copy;
}

// === ARCHIVO: src/domain/ports/ProductRepository.ts ===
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

// === ARCHIVO: src/domain/ports/ListProductsPort.ts ===
import { Product, isProduct } from '../models/Product';

export type ListProductsResult = Product[];
export type ListProductsExecutor = () => Promise<ListProductsResult>;

/**
 * Puerto de entrada para consultar el catálogo sin acoplar el adaptador HTTP
 * a la implementación concreta del caso de uso.
 */
export interface ListProductsPort {
  execute(): Promise<ListProductsResult>;
}

export function isListProductsPort(value: unknown): value is ListProductsPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { execute?: unknown };
  return typeof candidate.execute === 'function';
}

export function isProductList(value: unknown): value is Product[] {
  return Array.isArray(value) && value.every((item) => isProduct(item));
}

export async function executeListProducts(
  port: ListProductsPort
): Promise<ListProductsResult> {
  return port.execute();
}

// === ARCHIVO: src/domain/ports/CreateProductPort.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product } from '../models/Product';
import {
  CreateProductInput,
  hasCreateProductInputShape,
} from '../models/CreateProductInput';

export type CreateProductResult = Product;
export type CreateProductExecutor = (
  input: CreateProductInput
) => Promise<CreateProductResult>;

/**
 * Puerto de entrada para crear productos. El controlador depende de este
 * contrato y el caso de uso conserva la validación y las reglas de negocio.
 */
export interface CreateProductPort {
  execute(input: CreateProductInput): Promise<CreateProductResult>;
}

export function isCreateProductPort(value: unknown): value is CreateProductPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { execute?: unknown };
  return typeof candidate.execute === 'function';
}

export function canExecuteCreateProduct(
  port: unknown,
  input: unknown
): port is CreateProductPort {
  throw new Error('TODO(reto): canExecuteCreateProduct');
}

export async function executeCreateProduct(
  port: CreateProductPort,
  input: CreateProductInput
): Promise<CreateProductResult> {
  return port.execute(input);
}

// === ARCHIVO: src/infrastructure/http/controllers/ListProductsController.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response } from 'express';
import { ListProductsPort } from '../../../domain/ports/ListProductsPort';

/**
 * Adaptador de entrada para exponer el catálogo mediante HTTP.
 */
export class ListProductsController {
  constructor(private readonly listProducts: ListProductsPort) {}

  async handle(req: Request, res: Response, next: NextFunction): Promise<void> {
    throw new Error('TODO(reto): handle');
  }
}

// === ARCHIVO: src/application/products/ListProducts.ts ===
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

// === ARCHIVO: src/infrastructure/persistence/InMemoryProductRepository.ts ===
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

// === ARCHIVO: src/infrastructure/http/controllers/CreateProductController.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response } from 'express';
import { CreateProductInput } from '../../../domain/models/CreateProductInput';
import { CreateProductPort } from '../../../domain/ports/CreateProductPort';

/**
 * Adaptador de entrada para POST /products. La validación y las reglas de
 * negocio permanecen en el caso de uso; este componente solo traduce HTTP.
 */
export class CreateProductController {
  constructor(private readonly createProduct: CreateProductPort) {}

  async handle(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    throw new Error('TODO(reto): handle');
  }
}

// === ARCHIVO: src/application/products/CreateProduct.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DuplicateProductError, ValidationError } from '../../domain/errors/DomainErrors';
import { CreateProductInput } from '../../domain/models/CreateProductInput';
import { Product, normalizeProductName } from '../../domain/models/Product';
import { CreateProductPort } from '../../domain/ports/CreateProductPort';
import { IdGenerator } from '../../domain/ports/IdGenerator';
import { ProductRepository } from '../../domain/ports/ProductRepository';
import { createProductSchema } from '../validation/productSchemas';

const INVALID_PRODUCT_MESSAGE = 'Los datos del producto no son válidos';

/**
 * Caso de uso de creación. Garantiza que solo llegan al repositorio productos
 * con datos válidos y un nombre que todavía no existe en el catálogo.
 */
export class CreateProduct implements CreateProductPort {
  constructor(
    private readonly repository: ProductRepository,
    private readonly idGenerator: IdGenerator
  ) {}

  async execute(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): execute');
  }

  private validateAndNormalizeName(name: unknown): string {
    throw new Error('TODO(reto): validateAndNormalizeName');
  }

  private validatePrice(price: unknown): number {
    throw new Error('TODO(reto): validatePrice');
  }

  private validateStock(stock: unknown): number {
    throw new Error('TODO(reto): validateStock');
  }

  private validateAgainstSharedSchema(input: CreateProductInput): void {
    throw new Error('TODO(reto): validateAgainstSharedSchema');
  }
}

// === ARCHIVO: src/infrastructure/http/middlewares/errorHandler.ts ===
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

// === ARCHIVO: src/acceptance/f1.test.ts ===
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

// === ARCHIVO: src/acceptance/f2.test.ts ===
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

// === ARCHIVO: src/domain/ports/UpdateProductPort.ts ===
import { Product } from '../models/Product';
import { UpdateProductInput } from '../models/UpdateProductInput';

export type UpdateProductResult = Product;

export type UpdateProductExecutor = (
  productId: string,
  input: UpdateProductInput
) => Promise<UpdateProductResult>;

/**
 * Puerto de entrada para modificar un producto existente. El adaptador HTTP
 * solo traduce la petición; la validación y las reglas de negocio permanecen
 * en el caso de uso que implementa este contrato.
 */
export interface UpdateProductPort {
  execute(
    productId: string,
    input: UpdateProductInput
  ): Promise<UpdateProductResult>;
}

export function isUpdateProductPort(value: unknown): value is UpdateProductPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { execute?: unknown };
  return typeof candidate.execute === 'function';
}

export async function executeUpdateProduct(
  port: UpdateProductPort,
  productId: string,
  input: UpdateProductInput
): Promise<UpdateProductResult> {
  return port.execute(productId, input);
}

// === ARCHIVO: src/domain/ports/DeleteProductPort.ts ===
import { ProductId } from '../models/Product';

export type DeleteProductResult = void;

export type DeleteProductExecutor = (
  productId: ProductId
) => Promise<DeleteProductResult>;

/**
 * Puerto de entrada para eliminar productos por identificador. La ausencia
 * del producto se comunica mediante el error de dominio correspondiente y
 * una eliminación exitosa no necesita devolver una representación al cliente.
 */
export interface DeleteProductPort {
  execute(productId: ProductId): Promise<DeleteProductResult>;
}

export function isDeleteProductPort(value: unknown): value is DeleteProductPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as { execute?: unknown };
  return typeof candidate.execute === 'function';
}

export async function executeDeleteProduct(
  port: DeleteProductPort,
  productId: ProductId
): Promise<DeleteProductResult> {
  return port.execute(productId);
}

// === ARCHIVO: src/domain/ports/IdGenerator.ts ===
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

// === ARCHIVO: src/domain/errors/DomainErrors.ts ===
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

// === ARCHIVO: src/application/validation/productSchemas.ts ===
import { z } from 'zod';
import { CreateProductInput } from '../../domain/models/CreateProductInput';
import { UpdateProductInput } from '../../domain/models/UpdateProductInput';

export const productValidationMessages = {
  nameRequired: 'The product name is required.',
  nameString: 'The product name must be a string.',
  nameEmpty: 'The product name must not be empty.',
  priceRequired: 'The product price is required.',
  priceNumber: 'The product price must be a number.',
  priceFinite: 'The product price must be a finite number.',
  priceNegative: 'The product price must be greater than or equal to zero.',
  stockRequired: 'The product stock is required.',
  stockNumber: 'The product stock must be a number.',
  stockInteger: 'The product stock must be an integer.',
  stockNegative: 'The product stock must be greater than or equal to zero.',
  emptyUpdate: 'At least one product field must be provided for update.',
} as const;

/**
 * El nombre se recorta durante el parseo. La normalización de mayúsculas y
 * espacios internos pertenece al caso de uso que aplica la regla de unicidad.
 */
export const productNameSchema = z
  .string({
    required_error: productValidationMessages.nameRequired,
    invalid_type_error: productValidationMessages.nameString,
  })
  .trim()
  .min(1, productValidationMessages.nameEmpty);

export const productPriceSchema = z
  .number({
    required_error: productValidationMessages.priceRequired,
    invalid_type_error: productValidationMessages.priceNumber,
  })
  .finite(productValidationMessages.priceFinite)
  .nonnegative(productValidationMessages.priceNegative);

export const productStockSchema = z
  .number({
    required_error: productValidationMessages.stockRequired,
    invalid_type_error: productValidationMessages.stockNumber,
  })
  .int(productValidationMessages.stockInteger)
  .nonnegative(productValidationMessages.stockNegative);

/**
 * Esquema de entrada para POST /products. No transforma identificadores ni
 * aplica reglas que dependan del estado del repositorio.
 */
export const createProductSchema = z.object({
  name: productNameSchema,
  price: productPriceSchema,
  stock: productStockSchema,
});

/**
 * En una actualización todos los campos son opcionales, pero un objeto sin
 * ningún campo no representa una operación útil y se rechaza explícitamente.
 */
export const updateProductSchema = createProductSchema
  .partial()
  .refine(
    (value) =>
      value.name !== undefined ||
      value.price !== undefined ||
      value.stock !== undefined,
    {
      message: productValidationMessages.emptyUpdate,
    }
  );

export const createProductInputSchema = createProductSchema;
export const updateProductInputSchema = updateProductSchema;

export type CreateProductSchemaInput = z.input<typeof createProductSchema>;
export type CreateProductSchemaOutput = z.output<typeof createProductSchema>;
export type UpdateProductSchemaInput = z.input<typeof updateProductSchema>;
export type UpdateProductSchemaOutput = z.output<typeof updateProductSchema>;

export type ProductFieldErrors = Record<string, string[] | undefined>;

export interface ProductValidationIssue {
  field: string;
  code: string;
  message: string;
}

export function parseCreateProductInput(input: unknown): CreateProductInput {
  return createProductSchema.parse(input);
}

export function parseUpdateProductInput(input: unknown): UpdateProductInput {
  return updateProductSchema.parse(input);
}

export function safeParseCreateProductInput(input: unknown) {
  return createProductSchema.safeParse(input);
}

export function safeParseUpdateProductInput(input: unknown) {
  return updateProductSchema.safeParse(input);
}

/**
 * Convierte los issues de Zod en una estructura serializable para el cuerpo
 * uniforme de error, sin filtrar la instancia completa de la librería.
 */
export function mapProductValidationIssues(
  error: z.ZodError
): ProductValidationIssue[] {
  return error.issues.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.join('.') : 'body',
    code: issue.code,
    message: issue.message,
  }));
}

export function getCreateProductFieldErrors(
  error: z.ZodError
): ProductFieldErrors {
  return error.flatten().fieldErrors;
}

export function getUpdateProductFieldErrors(
  error: z.ZodError
): ProductFieldErrors {
  return error.flatten().fieldErrors;
}

export const productSchemas = {
  create: createProductSchema,
  update: updateProductSchema,
} as const;

export default productSchemas;

// === ARCHIVO: src/application/products/UpdateProduct.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product, normalizeProductName } from '../../domain/models/Product';
import { UpdateProductInput } from '../../domain/models/UpdateProductInput';
import { ProductRepository } from '../../domain/ports/ProductRepository';
import { UpdateProductPort } from '../../domain/ports/UpdateProductPort';
import {
  DuplicateProductError,
  ProductNotFoundError,
  ValidationError,
} from '../../domain/errors/DomainErrors';
import { updateProductSchema } from '../validation/productSchemas';

interface UpdateSchemaLike {
  safeParse?: (value: unknown) => { success: boolean; error?: unknown };
  parse?: (value: unknown) => unknown;
}

/**
 * Caso de uso de actualización parcial. La existencia del producto y la
 * unicidad del nombre se comprueban antes de delegar la escritura al puerto.
 */
export class UpdateProduct implements UpdateProductPort {
  constructor(private readonly repository: ProductRepository) {}

  async execute(id: string, input: UpdateProductInput): Promise<Product> {
    throw new Error('TODO(reto): execute');
  }

  private validateId(id: string): string {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new ValidationError('A valid product id is required');
    }

    return id;
  }

  private validateChanges(input: UpdateProductInput): UpdateProductInput {
    if (typeof input !== 'object' || input === null || Array.isArray(input)) {
      throw new ValidationError('The product update must be an object');
    }

    const candidate = input as unknown as Record<string, unknown>;
    const hasChanges =
      candidate.name !== undefined ||
      candidate.price !== undefined ||
      candidate.stock !== undefined;

    if (!hasChanges) {
      throw new ValidationError('At least one product field must be provided');
    }

    this.assertSharedSchema(input);

    const changes: UpdateProductInput = {};

    if (candidate.name !== undefined) {
      const name = candidate.name;

      if (typeof name !== 'string') {
        throw new ValidationError('Product name must be a string');
      }

      const normalizedName = normalizeProductName(name);

      if (normalizedName.length === 0) {
        throw new ValidationError('Product name cannot be empty');
      }

      changes.name = normalizedName;
    }

    if (candidate.price !== undefined) {
      const price = candidate.price;

      if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
        throw new ValidationError(
          'Product price must be a finite number greater than or equal to zero'
        );
      }

      changes.price = price;
    }

    if (candidate.stock !== undefined) {
      const stock = candidate.stock;

      if (typeof stock !== 'number' || !Number.isInteger(stock) || stock < 0) {
        throw new ValidationError(
          'Product stock must be an integer greater than or equal to zero'
        );
      }

      changes.stock = stock;
    }

    return changes;
  }

  private assertSharedSchema(input: UpdateProductInput): void {
    const schema = updateProductSchema as unknown as UpdateSchemaLike;

    if (typeof schema.safeParse === 'function') {
      const result = schema.safeParse(input);

      if (!result.success) {
        throw new ValidationError(this.schemaMessage(result.error));
      }

      return;
    }

    if (typeof schema.parse === 'function') {
      try {
        schema.parse(input);
      } catch {
        throw new ValidationError('The product update is invalid');
      }
    }
  }

  private schemaMessage(error: unknown): string {
    if (typeof error === 'object' && error !== null && 'issues' in error) {
      const issues = (error as { issues?: unknown }).issues;

      if (Array.isArray(issues) && issues.length > 0) {
        const firstIssue = issues[0] as { message?: unknown };

        if (typeof firstIssue.message === 'string') {
          return firstIssue.message;
        }
      }
    }

    return 'The product update is invalid';
  }
}

// === ARCHIVO: src/application/products/DeleteProduct.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductRepository } from '../../domain/ports/ProductRepository';
import { DeleteProductPort } from '../../domain/ports/DeleteProductPort';
import {
  ProductNotFoundError,
  ValidationError,
} from '../../domain/errors/DomainErrors';

/**
 * Caso de uso de eliminación. El repositorio informa si el identificador
 * existía y el caso de uso traduce una ausencia al error de dominio tipado.
 */
export class DeleteProduct implements DeleteProductPort {
  constructor(private readonly repository: ProductRepository) {}

  async execute(id: string): Promise<void> {
    throw new Error('TODO(reto): execute');
  }

  private validateId(id: string): string {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new ValidationError('A valid product id is required');
    }

    return id;
  }
}

// === ARCHIVO: src/infrastructure/id/UuidGenerator.ts ===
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

// === ARCHIVO: src/infrastructure/http/controllers/UpdateProductController.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response } from 'express';

import { UpdateProductInput } from '../../../domain/models/UpdateProductInput';
import { UpdateProductPort } from '../../../domain/ports/UpdateProductPort';

interface UpdateProductRouteParams {
  id: string;
}

type UpdateProductHttpRequest = Request & {
  params: UpdateProductRouteParams;
  body: UpdateProductInput;
};

/**
 * Adaptador HTTP para PUT /products/:id.
 *
 * Traduce la petición a la firma del puerto de actualización y entrega el
 * producto resultante con 200. La validación, la búsqueda y las reglas de
 * negocio pertenecen al caso de uso; cualquier rechazo se reenvía a next.
 */
export class UpdateProductController {
  constructor(private readonly updateProduct: UpdateProductPort) {}

  async handle(
    request: UpdateProductHttpRequest,
    response: Response,
    next: NextFunction
  ): Promise<void> {
    throw new Error('TODO(reto): handle');
  }

  private extractProductId(request: Request): string {
    const rawId: unknown = request.params.id;

    if (typeof rawId !== 'string' || rawId.trim().length === 0) {
      return '';
    }

    return rawId;
  }
}

// === ARCHIVO: src/infrastructure/http/controllers/DeleteProductController.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response } from 'express';
import { DeleteProductPort } from '../../../domain/ports/DeleteProductPort';

/**
 * Adaptador de entrada para DELETE /products/:id.
 *
 * El controlador no decide si el producto existe ni cómo se persiste el
 * borrado: extrae el identificador de la ruta, delega la operación en el
 * puerto de entrada y traduce el resultado exitoso a un 204 sin cuerpo.
 * Cualquier rechazo del caso de uso se entrega a next para que el
 * middleware centralizado construya la respuesta de error.
 */
export class DeleteProductController {
  constructor(private readonly deleteProduct: DeleteProductPort) {}

  async handle(req: Request, res: Response, next: NextFunction): Promise<void> {
    throw new Error('TODO(reto): handle');
  }

  private extractProductId(req: Request): string {
    const rawId: unknown = req.params.id;

    if (typeof rawId !== 'string' || rawId.trim().length === 0) {
      return '';
    }

    return rawId;
  }
}

// === ARCHIVO: src/infrastructure/http/routes/productRoutes.ts ===
import { Router } from 'express';
import { CreateProductController } from '../controllers/CreateProductController';
import { DeleteProductController } from '../controllers/DeleteProductController';
import { ListProductsController } from '../controllers/ListProductsController';
import { UpdateProductController } from '../controllers/UpdateProductController';

/**
 * Controladores ya construidos por la raíz de composición. El router solo
 * conoce la superficie HTTP de cada operación: no instancia casos de uso,
 * no resuelve repositorios y no contiene reglas de negocio.
 */
export interface ProductControllers {
  listProducts: ListProductsController;
  createProduct: CreateProductController;
  updateProduct: UpdateProductController;
  deleteProduct: DeleteProductController;
}

/**
 * Variante con nombres explícitos para quien prefiera declarar las
 * dependencias con el sufijo Controller.
 */
export interface NamedProductControllers {
  listProductsController: ListProductsController;
  createProductController: CreateProductController;
  updateProductController: UpdateProductController;
  deleteProductController: DeleteProductController;
}

export type ProductRouterDependencies = ProductControllers | NamedProductControllers;

/**
 * Construye el router del recurso. Se espera que la aplicación lo monte en
 * /products; por eso la colección vive en "/" y el recurso individual en
 * "/:id". Los handlers delegan en los controladores y estos, a su vez,
 * entregan los rechazos asíncronos a next para el errorHandler.
 */
export function createProductRouter(
  dependencies: ProductRouterDependencies
): Router {
  const controllers = resolveControllers(dependencies);
  const router = Router();

  router.get('/', (req, res, next) => {
    void controllers.listProducts.handle(req, res, next);
  });

  router.post('/', (req, res, next) => {
    void controllers.createProduct.handle(req, res, next);
  });

  router.put('/:id', (req, res, next) => {
    void controllers.updateProduct.handle(req, res, next);
  });

  router.delete('/:id', (req, res, next) => {
    void controllers.deleteProduct.handle(req, res, next);
  });

  return router;
}

function resolveControllers(
  dependencies: ProductRouterDependencies
): ProductControllers {
  if ('listProductsController' in dependencies) {
    return {
      listProducts: dependencies.listProductsController,
      createProduct: dependencies.createProductController,
      updateProduct: dependencies.updateProductController,
      deleteProduct: dependencies.deleteProductController,
    };
  }

  return dependencies;
}

export default createProductRouter;

// === ARCHIVO: src/infrastructure/persistence/CachedProductRepository.ts ===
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

// === ARCHIVO: src/app.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import express, { Express, NextFunction, Request, Response } from 'express';
import { CreateProduct } from './application/products/CreateProduct';
import { DeleteProduct } from './application/products/DeleteProduct';
import { ListProducts } from './application/products/ListProducts';
import { UpdateProduct } from './application/products/UpdateProduct';
import { Product } from './domain/models/Product';
import { ProductRepository } from './domain/ports/ProductRepository';
import { CreateProductController } from './infrastructure/http/controllers/CreateProductController';
import { DeleteProductController } from './infrastructure/http/controllers/DeleteProductController';
import { ListProductsController } from './infrastructure/http/controllers/ListProductsController';
import { UpdateProductController } from './infrastructure/http/controllers/UpdateProductController';
import { errorHandler } from './infrastructure/http/middlewares/errorHandler';
import {
  createProductRouter,
  ProductControllers,
} from './infrastructure/http/routes/productRoutes';
import { UuidGenerator } from './infrastructure/id/UuidGenerator';
import { CachedProductRepository } from './infrastructure/persistence/CachedProductRepository';
import { InMemoryProductRepository } from './infrastructure/persistence/InMemoryProductRepository';

export interface HealthResponse {
  status: string;
}

export interface ApplicationOptions {
  seedProducts?: Product[];
  corsOrigin?: string;
}

export interface CatalogComposition {
  repository: ProductRepository;
  controllers: ProductControllers;
}

const JSON_BODY_LIMIT = '1mb';

function cloneSeed(products: Product[]): Product[] {
  return products.map((product) => ({
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
  }));
}

/**
 * Composición manual del catálogo: los adaptadores de salida se crean aquí y
 * se inyectan por constructor en los casos de uso y en los controladores.
 */
export function createCatalogComposition(
  seedProducts: Product[] = []
): CatalogComposition {
  throw new Error('TODO(reto): createCatalogComposition');
}

function httpDefaults(allowedOrigin: string) {
  return (request: Request, response: Response, next: NextFunction): void => {
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('X-Frame-Options', 'DENY');
    response.setHeader('Referrer-Policy', 'no-referrer');
    response.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    response.setHeader('Vary', 'Origin');
    response.setHeader(
      'Access-Control-Allow-Methods',
      'GET,POST,PUT,DELETE,OPTIONS'
    );
    response.setHeader(
      'Access-Control-Allow-Headers',
      'Content-Type,Authorization'
    );

    if (request.method === 'OPTIONS') {
      response.status(204).end();
      return;
    }

    next();
  };
}

function routeNotFound(request: Request, response: Response): void {
  response.status(404).json({
    code: 'ROUTE_NOT_FOUND',
    message: `No route matches ${request.method} ${request.originalUrl}.`,
  });
}

export function createApplication(options: ApplicationOptions = {}): Express {
  const app = express();
  const composition = createCatalogComposition(options.seedProducts ?? []);
  const allowedOrigin = options.corsOrigin ?? '*';

  app.disable('x-powered-by');
  app.use(httpDefaults(allowedOrigin));
  app.use(express.json({ limit: JSON_BODY_LIMIT }));

  app.get('/health', (_request: Request, response: Response) => {
    const health: HealthResponse = { status: 'ok' };
    response.status(200).json(health);
  });

  app.use(
    '/products',
    createProductRouter({
      listProductsController: composition.controllers.listProducts,
      createProductController: composition.controllers.createProduct,
      updateProductController: composition.controllers.updateProduct,
      deleteProductController: composition.controllers.deleteProduct,
    })
  );

  app.use(routeNotFound);
  app.use(errorHandler);

  return app;
}

export const createApp = createApplication;
export const app = createApplication();

export default app;

// === ARCHIVO: src/server.ts ===
import { createServer, Server } from 'http';
import { AddressInfo } from 'net';
import { createApplication } from './app';

export const DEFAULT_PORT = 3000;
export const DEFAULT_HOST = '0.0.0.0';

const DEFAULT_SHUTDOWN_TIMEOUT_MS = 10_000;

export interface ServerOptions {
  port?: number;
  host?: string;
}

export interface RunningHttpServer {
  server: Server;
  port: number;
  host: string;
  url: string;
  close: () => Promise<void>;
}

export function parsePort(
  rawPort: string | undefined = process.env.PORT
): number {
  if (rawPort === undefined || rawPort.trim() === '') {
    return DEFAULT_PORT;
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < 0 || port > 65_535) {
    throw new RangeError(
      `Invalid PORT value "${rawPort}". Expected an integer between 0 and 65535.`
    );
  }

  return port;
}

export function resolveHost(
  rawHost: string | undefined = process.env.HOST
): string {
  const host = rawHost?.trim();
  return host ? host : DEFAULT_HOST;
}

function displayHost(host: string): string {
  if (host === '0.0.0.0' || host === '::') {
    return 'localhost';
  }

  return host.includes(':') && !host.startsWith('[') ? `[${host}]` : host;
}

export async function startHttpServer(
  options: ServerOptions = {}
): Promise<RunningHttpServer> {
  const application = createApplication();
  const requestedPort = options.port ?? parsePort();
  const host = options.host ?? resolveHost();
  const server = createServer(application);

  server.keepAliveTimeout = 5_000;
  server.headersTimeout = 10_000;

  await new Promise<void>((resolve, reject) => {
    const handleError = (error: Error): void => {
      server.removeListener('listening', handleListening);
      reject(error);
    };

    const handleListening = (): void => {
      server.removeListener('error', handleError);
      resolve();
    };

    server.once('error', handleError);
    server.once('listening', handleListening);
    server.listen(requestedPort, host);
  });

  const address = server.address() as AddressInfo | null;
  const port = address?.port ?? requestedPort;
  const url = `http://${displayHost(host)}:${port}`;

  let closePromise: Promise<void> | null = null;

  const close = (): Promise<void> => {
    if (closePromise !== null) {
      return closePromise;
    }

    closePromise = new Promise<void>((resolve, reject) => {
      if (!server.listening) {
        resolve();
        return;
      }

      server.close((error?: Error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    });

    return closePromise;
  };

  console.log(`[catalog-api] HTTP server listening on ${url}`);

  return { server, port, host, url, close };
}

export function installGracefulShutdown(
  runtime: RunningHttpServer,
  timeoutMs: number = DEFAULT_SHUTDOWN_TIMEOUT_MS
): () => void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log(`[catalog-api] ${signal} received; closing HTTP server`);

    const forceTimer = setTimeout(() => {
      console.error(
        '[catalog-api] graceful shutdown timed out; closing remaining connections'
      );
      runtime.server.closeAllConnections();
      process.exitCode = 1;
    }, timeoutMs);

    forceTimer.unref();

    runtime
      .close()
      .then(() => {
        clearTimeout(forceTimer);
        console.log('[catalog-api] HTTP server stopped');
      })
      .catch((error: unknown) => {
        clearTimeout(forceTimer);
        console.error('[catalog-api] failed to stop HTTP server', error);
        process.exitCode = 1;
      });
  };

  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);

  return () => {
    process.removeListener('SIGINT', shutdown);
    process.removeListener('SIGTERM', shutdown);
  };
}

export async function runHttpServer(
  options: ServerOptions = {}
): Promise<RunningHttpServer> {
  const runtime = await startHttpServer(options);
  installGracefulShutdown(runtime);
  return runtime;
}

if (require.main === module) {
  runHttpServer().catch((error: unknown) => {
    console.error('[catalog-api] failed to start HTTP server', error);
    process.exitCode = 1;
  });
}

export default runHttpServer;

// === ARCHIVO: src/main.ts ===
import { runHttpServer, startHttpServer } from './server';
import type { RunningHttpServer, ServerOptions } from './server';

export interface BootstrapOptions extends ServerOptions {
  handleProcessSignals?: boolean;
}

export { createApplication, createApp, app } from './app';
export {
  DEFAULT_HOST,
  DEFAULT_PORT,
  installGracefulShutdown,
  parsePort,
  resolveHost,
  runHttpServer,
  startHttpServer,
} from './server';

export function formatStartupError(error: unknown): string {
  if (error instanceof Error) {
    return error.stack ?? `${error.name}: ${error.message}`;
  }

  return String(error);
}

export async function bootstrap(
  options: BootstrapOptions = {}
): Promise<RunningHttpServer> {
  const { handleProcessSignals = true, ...serverOptions } = options;

  if (handleProcessSignals) {
    return runHttpServer(serverOptions);
  }

  return startHttpServer(serverOptions);
}

if (require.main === module) {
  bootstrap().catch((error: unknown) => {
    console.error(
      `[catalog-api] startup failed: ${formatStartupError(error)}`
    );
    process.exitCode = 1;
  });
}

export default bootstrap;
```
