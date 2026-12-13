# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Exposición del catálogo de productos a través de endpoints REST**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal ligera organizada en dominio, aplicación e infraestructura, con controladores Express como adaptadores de entrada, repositorios en memoria como adaptadores de salida y un decorador de caché para optimización |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- express 4.22.3
- tsx 4.23.16
- zod 3.25.76
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición y exposición de productos**: Endpoint REST que lista todos los productos.
- **Fase 2 — Validación de entradas**: Endpoint REST que valida las entradas y maneja los errores de manera centralizada.
- **Fase 3 — Optimización y refactorización**: Repositorio decorado con caché en memoria y expiración para los listados, integrado en la composición de la aplicación sin cambiar los endpoints, las validaciones ni el contrato de errores.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/infrastructure/http/controllers/ListProductsController.ts` — La pieza p1 (Adaptación HTTP de consultas y delegación de errores, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/products/ListProducts.ts` — La pieza p2 (Caso de uso de lectura y propagación explícita de fallos, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/InMemoryProductRepository.ts` — La pieza p3 (Persistencia en memoria detrás de un puerto de aplicación, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/controllers/CreateProductController.ts` — La pieza p4 (Adaptación HTTP de comandos sin duplicar reglas de negocio, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/products/CreateProduct.ts` — La pieza p5 (Validación de entradas, normalización y regla de unicidad, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/middlewares/errorHandler.ts` — La pieza p6 (Mapeo centralizado y seguro de errores a respuestas HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/controllers/UpdateProductController.ts` — absorbida: fuga de la pieza p1
- [ ] `src/infrastructure/http/controllers/DeleteProductController.ts` — absorbida: fuga de la pieza p1
- [ ] `src/application/products/UpdateProduct.ts` — absorbida: fuga de la pieza p2
- [ ] `src/application/products/DeleteProduct.ts` — absorbida: fuga de la pieza p2
- [ ] `src/app.ts` — absorbida: fuga de la pieza p2
- [ ] `src/infrastructure/persistence/CachedProductRepository.ts` — absorbida: fuga de la pieza p3
- [ ] `src/domain/ports/CreateProductPort.ts` — absorbida: fuga de la pieza p5

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición y exposición de productos | Adaptación HTTP de consultas y delegación de errores | `src/infrastructure/http/controllers/ListProductsController.ts:ListProductsController` | GET /products responde 200 con un arreglo JSON que contiene todos los productos.; Cuando el catálogo está vacío, GET /products responde 200 con un arreglo vacío.; Un fallo de lectura se delega mediante next y nunca se transforma en una respuesta exitosa. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición y exposición de productos | Caso de uso de lectura y propagación explícita de fallos | `src/application/products/ListProducts.ts:ListProducts` | GET /products responde 200 con un arreglo JSON que contiene todos los productos.; Cuando el catálogo está vacío, GET /products responde 200 con un arreglo vacío.; Un fallo de lectura se delega mediante next y nunca se transforma en una respuesta exitosa. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición y exposición de productos | Persistencia en memoria detrás de un puerto de aplicación | `src/infrastructure/persistence/InMemoryProductRepository.ts:InMemoryProductRepository` | GET /products responde 200 con un arreglo JSON que contiene todos los productos.; Cuando el catálogo está vacío, GET /products responde 200 con un arreglo vacío.; Un fallo de lectura se delega mediante next y nunca se transforma en una respuesta exitosa. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Validación de entradas | Adaptación HTTP de comandos sin duplicar reglas de negocio | `src/infrastructure/http/controllers/CreateProductController.ts:CreateProductController` | POST /products con una entrada válida responde 201 y devuelve el producto creado.; Un precio negativo o un nombre vacío produce un error de validación sin persistir el producto.; Un nombre duplicado, ignorando mayúsculas y espacios exteriores, produce 409 y no crea otro producto.; Los errores de validación, nombres duplicados, JSON malformado y fallos desconocidos se responden desde un único middleware con estados y códigos consistentes. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Validación de entradas | Validación de entradas, normalización y regla de unicidad | `src/application/products/CreateProduct.ts:CreateProduct` | POST /products con una entrada válida responde 201 y devuelve el producto creado.; Un precio negativo o un nombre vacío produce un error de validación sin persistir el producto.; Un nombre duplicado, ignorando mayúsculas y espacios exteriores, produce 409 y no crea otro producto.; Los errores de validación, nombres duplicados, JSON malformado y fallos desconocidos se responden desde un único middleware con estados y códigos consistentes. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Validación de entradas | Mapeo centralizado y seguro de errores a respuestas HTTP | `src/infrastructure/http/middlewares/errorHandler.ts:errorHandler` | POST /products con una entrada válida responde 201 y devuelve el producto creado.; Un precio negativo o un nombre vacío produce un error de validación sin persistir el producto.; Un nombre duplicado, ignorando mayúsculas y espacios exteriores, produce 409 y no crea otro producto.; Los errores de validación, nombres duplicados, JSON malformado y fallos desconocidos se responden desde un único middleware con estados y códigos consistentes. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Optimización y refactorización | Optimización mediante decorador, expiración de caché y consistencia tras escrituras | — | Dos lecturas consecutivas dentro del TTL consultan una sola vez el repositorio interno.; Después de un POST /products exitoso, la caché se invalida y el siguiente GET /products incluye el producto creado.; Al vencer el TTL se vuelve a consultar el repositorio interno.; Un fallo de lectura se propaga sin convertirse en una colección vacía y una escritura fallida no invalida la caché vigente. | — | — |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (31)

- `package.json`
- `tsconfig.json`
- `src/domain/models/Product.ts`
- `src/domain/models/CreateProductInput.ts`
- `src/domain/models/UpdateProductInput.ts`
- `src/domain/ports/ProductRepository.ts`
- `src/domain/ports/ListProductsPort.ts`
- `src/domain/ports/CreateProductPort.ts`
- `src/infrastructure/http/controllers/ListProductsController.ts`
- `src/application/products/ListProducts.ts`
- `src/infrastructure/persistence/InMemoryProductRepository.ts`
- `src/infrastructure/http/controllers/CreateProductController.ts`
- `src/application/products/CreateProduct.ts`
- `src/infrastructure/http/middlewares/errorHandler.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/domain/ports/UpdateProductPort.ts`
- `src/domain/ports/DeleteProductPort.ts`
- `src/domain/ports/IdGenerator.ts`
- `src/domain/errors/DomainErrors.ts`
- `src/application/validation/productSchemas.ts`
- `src/application/products/UpdateProduct.ts`
- `src/application/products/DeleteProduct.ts`
- `src/infrastructure/id/UuidGenerator.ts`
- `src/infrastructure/http/controllers/UpdateProductController.ts`
- `src/infrastructure/http/controllers/DeleteProductController.ts`
- `src/infrastructure/http/routes/productRoutes.ts`
- `src/infrastructure/persistence/CachedProductRepository.ts`
- `src/app.ts`
- `src/server.ts`
- `src/main.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/domain/models` (presente)
- `src/domain/ports` (presente)
- `src/domain/errors` (presente)
- `src/application/products` (presente)
- `src/application/validation` (presente)
- `src/infrastructure/http/controllers` (presente)
- `src/infrastructure/http/middlewares` (presente)
- `src/infrastructure/http/routes` (presente)
- `src/infrastructure/persistence` (presente)
- `src/infrastructure/id` (presente)
- `src/__tests__` (ausente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Arquitectura hexagonal ligera organizada en dominio, aplicación e infraestructura, con controladores Express como adaptadores de entrada, repositorios en memoria como adaptadores de salida y un decorador de caché para optimización**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores (corrida e2e matriz-5)
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*