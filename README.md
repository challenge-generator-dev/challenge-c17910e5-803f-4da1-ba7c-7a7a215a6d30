# Exposición del catálogo de productos a través de endpoints REST

El sistema debe exponer un catálogo de productos a través de endpoints REST. Los productos tienen nombre, precio y stock. El sistema debe validar que los nombres no sean duplicados y que los precios no sean negativos. Además, debe manejar los errores de manera centralizada.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript
- **Framework:** Express 4
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición y exposición de productos

**Objetivo:** Exponer los productos a través de un endpoint REST

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Crea un endpoint que liste todos los productos.
- Asegúrate de que los productos tengan nombre, precio y stock.

**Entregable:** Endpoint REST que lista todos los productos.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que los productos deben tener nombre, precio y stock.

</details>

### Fase 2: Validación de entradas

**Objetivo:** Validar que los nombres de los productos no sean duplicados y que los precios no sean negativos

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Agrega validaciones para asegurar que los nombres de los productos no sean duplicados y que los precios no sean negativos.
- Maneja los errores de manera centralizada.

**Entregable:** Endpoint REST que valida las entradas y maneja los errores de manera centralizada.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que debes validar que los nombres de los productos no sean duplicados y que los precios no sean negativos.
- Maneja los errores de manera centralizada para asegurar una experiencia de usuario consistente.

</details>

### Fase 3: Optimización y refactorización

**Objetivo:** Optimizar y refactorizar el código para mejorar la eficiencia y mantenibilidad

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa la optimización como un decorador del puerto ProductRepository; los casos de uso y controladores no deben conocer la caché.
- Conserva InMemoryProductRepository como almacenamiento interno y conecta CachedProductRepository únicamente en la composición de la aplicación.
- Mantén verdes los casos de f1 y f2 y demuestra mediante pruebas la reutilización de lecturas, la expiración, la invalidación tras un alta exitosa y la propagación de fallos.

**Entregable:** Repositorio decorado con caché en memoria y expiración para los listados, integrado en la composición de la aplicación sin cambiar los endpoints, las validaciones ni el contrato de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que debes aplicar patrones de diseño y buenas prácticas para mejorar la eficiencia y mantenibilidad del código.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es un endpoint REST y cómo se utiliza en este reto?
- **paraQueSirve**: ¿Para qué sirve la validación de entradas en este reto?
- **comoSeUsa**: ¿Cómo se usa el manejo centralizado de errores en este reto?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir en este reto y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica la optimización y refactorización del código en este reto?

## Criterios de Evaluacion

- Exposición de productos a través de un endpoint REST.
- Validación de entradas para asegurar que los nombres de los productos no sean duplicados y que los precios no sean negativos.
- Manejo centralizado de errores.
- Optimización y refactorización del código para mejorar la eficiencia y mantenibilidad.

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

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
