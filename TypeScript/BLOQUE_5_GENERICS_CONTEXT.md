# Bloque 5 — Generics

## Objetivo

Crear funciones y tipos reutilizables que conserven la información de tipos de sus datos.

## Conceptos

- funciones genéricas
- arrays genéricos
- restricciones básicas
- reutilización de tipos
- generics aplicados a casos reales
- inferencia automática y conservación de la relación entre entrada y salida
- parámetros genéricos independientes como `T`, `U`, `E`, `L` y `V`
- restricciones con `extends`, `keyof T` y `K extends keyof T`
- tipos de acceso indexado `T[K]` y diferencias entre `K[]`, `T[K][]` y `T[]`
- interfaces genéricas con uno y dos parámetros
- conexión entre los parámetros de una función y los de una interfaz
- discriminated unions genéricas y retornos que incluyen `undefined`
- `map()`, `filter()`, `find()`, `slice()` y eliminación de duplicados con `Set`
- actualizaciones inmutables, copias superficiales y conservación de referencias
- búsquedas, reemplazos, paginación y resultados con metadatos

## Ejercicios completados

Estado: COMPLETADO. 27 ejercicios realizados.

Último ejercicio completado: Ejercicio 27 — `filterPropertyReport`.

- [x] Ejercicio 1 — [getFirstItem](05-generics/01-get-first-item.ts): función con `T[]`, inferencia según el array y retorno `T | undefined`.
- [x] Ejercicio 2 — [createPair](05-generics/02-create-pair.ts): parámetros independientes `T` y `U`, valores de tipos distintos y retorno de tupla `[T, U]`.
- [x] Ejercicio 3 — [getProperty](05-generics/03-get-property.ts): objeto genérico, restricción `U extends keyof T` y retorno `T[U]`; `U` cumple aquí el papel de clave que después se denomina `K`.
- [x] Ejercicio 4 — [getItemId](05-generics/04-get-item-id.ts): restricción estructural `T extends { id: number }` y acceso seguro a `id`.
- [x] Ejercicio 5 — [getResponseData](05-generics/05-api-response.ts): interfaz `ApiResponse<T>`, datos de un objeto o de un array y conexión con el retorno `T` de la función.
- [x] Ejercicio 6 — [updateProperty](05-generics/06-update-property.ts): `K extends keyof T`, valor `T[K]`, propiedad calculada y copia superficial mediante spread.
- [x] Ejercicio 7 — [findById](05-generics/07-find-by-id.ts): restricción de `id`, búsqueda con `find()` y resultado `T | undefined`.
- [x] Ejercicio 8 — [getResultValue y getResultError](05-generics/08-handle-result.ts): `SuccessResult<T>`, `ErrorResult<E>`, union genérica `Result<T, E>`, narrowing por `success` y retornos `T | undefined` o `E | undefined`.
- [x] Ejercicio 9 — [getPropertyValues](05-generics/09-get-property-values.ts): extracción de valores con `map()` y retorno `T[K][]`.
- [x] Ejercicio 10 — [wrapItems](05-generics/10-wrap-items.ts): interfaz `WrappedItem<T>`, envoltorios creados con `map()` y retorno `WrappedItem<T>[]`.
- [x] Ejercicio 11 — [createListResponse](05-generics/11-create-list-response.ts): interfaz `ListResponse<T>`, array interno `T[]`, total de elementos y reutilización del array recibido.
- [x] Ejercicio 12 — [createSelection](05-generics/12-create-selection.ts): interfaz `Selection<T>`, opciones `T[]` y selección `T | undefined` según el índice.
- [x] Ejercicio 13 — [getValueOrDefault](05-generics/13-get-value-or-default.ts): valor `T | undefined`, alternativa de tipo `T` y retorno sin `undefined` para los casos practicados.
- [x] Ejercicio 14 — [replaceItem](05-generics/14-replace-item.ts): sustitución por índice con `map()`, nuevo array `T[]` y conservación de los elementos no reemplazados.
- [x] Ejercicio 15 — [filterActiveItems](05-generics/15-filter-active-items.ts): restricción `T extends { active: boolean }` y filtrado conservando el tipo completo de cada elemento.
- [x] Ejercicio 16 — [toggleActiveById](05-generics/16-toggle-active-by-id.ts): restricción de `id` y `active`, `map()` y copias superficiales; la solución crea un objeto nuevo para cada elemento y cambia `active` en las coincidencias.
- [x] Ejercicio 17 — [updateNameById](05-generics/17-update-name-by-id.ts): restricción de `id` y `name`, copia solo cuando hay un cambio de nombre y conservación de referencias en los demás casos.
- [x] Ejercicio 18 — [upsertById](05-generics/18-upsert-by-id.ts): reemplazo o inserción por `id`, nuevo array, copia superficial del objeto introducido y conservación de los elementos no afectados.
- [x] Ejercicio 19 — [removeById](05-generics/19-remove-by-id.ts): interfaz `RemoveResult<T>`, `filter()` para los restantes y `find()` para el eliminado, con comprobaciones de referencias.
- [x] Ejercicio 20 — [paginateItems](05-generics/20-paginate-items.ts): interfaz `PaginatedResult<T>`, copia parcial con `slice()` y metadatos de paginación.
- [x] Ejercicio 21 — [findByProperty](05-generics/21-find-by-property.ts): clave `K`, valor de búsqueda `T[K]`, `find()` y retorno `T | undefined`.
- [x] Ejercicio 22 — [filterByProperty](05-generics/22-filter-by-property.ts): datos de entrada inferidos sin interfaces explícitas para cada entidad, contrato `FilterResult<T>`, filtrado y total de coincidencias.
- [x] Ejercicio 23 — [replacePropertyValue](05-generics/23-replace-property-value.ts): valores de comparación y reemplazo `T[K]`, literal unions, actualizaciones con `map()` y copia solo de los objetos que cambian.
- [x] Ejercicio 24 — [getUniquePropertyValues](05-generics/24-get-unique-property-values.ts): `map()` y `Set`, interfaz `UniqueResult<V>`, retorno `UniqueResult<T[K]>` y propiedades con valores unión, incluido `string | number`.
- [x] Ejercicio 25 — [createLabeledItem](05-generics/25-create-labeled-item.ts): interfaz `LabeledItem<T, L>`, dos parámetros independientes, retorno `LabeledItem<T, L>` e inferencia de ambos tipos.
- [x] Ejercicio 26 — [getPropertyEntries](05-generics/26-get-property-entries.ts): interfaz `PropertyEntry<T, V>`, conexión de `V` con `T[K]`, retorno `PropertyEntry<T, T[K]>[]`, `map()` y conservación de referencias a los objetos originales.
- [x] Ejercicio 27 — [filterPropertyReport](05-generics/27-filter-property-report.ts): interfaz `FilterReport<T, V>`, retorno `FilterReport<T, T[K]>`, combinación de `filter()` y `map()` y distinción entre el objeto de informe y sus arrays internos.

## Conceptos dominados

Competencias adquiridas con una base suficiente para continuar:

- crear funciones reutilizables que conservan los tipos de entrada y los relacionan con la salida
- aprovechar la inferencia con números, strings, objetos y arrays
- utilizar parámetros genéricos independientes y restricciones estructurales
- relacionar un objeto, una clave permitida y el tipo de su valor mediante `keyof` y acceso indexado
- construir interfaces genéricas para respuestas, selecciones, paginación e informes
- combinar generics con discriminated unions y resultados posiblemente ausentes
- buscar, filtrar, transformar y obtener valores únicos conservando la información de tipos
- distinguir un nuevo contenedor de una copia de sus objetos y realizar actualizaciones sin modificar los originales

El progreso es notable y el bloque está completado, pero no implica dominio completo de todas las combinaciones. La lectura de firmas complejas, `T[K][]` y la conexión entre funciones e interfaces con varios parámetros requieren refuerzo gradual. Los ejercicios 26 y 27 se completaron después de corregir sus tipos de retorno.

## Fundamentos e inferencia de generics

Un generic es un parámetro de tipo: permite escribir una función o contrato reutilizable cuyo tipo concreto se determina al utilizarlo. A diferencia de una función limitada a `number[]`, una función con `T[]` puede trabajar con arrays de distintos tipos conservando el tipo de sus elementos en el resultado.

Firma simplificada del primer ejercicio:

```ts
declare function getFirstItem<T>(items: T[]): T | undefined;

const firstNumber = getFirstItem([10, 20]); // number | undefined
const firstName = getFirstItem(["Marc", "Anna"]); // string | undefined
```

TypeScript infiere `T` a partir del argumento; normalmente no hace falta escribirlo en la llamada. El generic conserva una relación entre tipos, mientras que `any` perdería las comprobaciones que permiten aprovechar esa relación. Los generics no validan datos externos en ejecución.

Las interfaces explícitas no son obligatorias para inferir la estructura de objetos: el ejercicio 22 recibe arrays de objetos cuyo tipo se deduce de sus valores. Conviene declarar interfaces cuando se quiere establecer y reutilizar un contrato, documentar un resultado o limitar una propiedad a una literal union. Por ejemplo, `category: "Accessories" | "Displays"` conserva esa restricción; una propiedad mutable inferida desde un objeto puede ampliarse a `string`.

## Múltiples parámetros genéricos

Las letras no tienen significado especial. `T`, `U`, `V`, `E` o `L` son nombres de parámetros de tipo; su papel lo define la firma. Los parámetros son independientes salvo que el contrato establezca una relación entre ellos, y pueden coincidir en el mismo tipo o representar tipos distintos.

```ts
declare function createPair<T, U>(first: T, second: U): [T, U];

const pair = createPair("Marc", 34); // [string, number]
```

Aquí `T` representa el primer valor y `U` el segundo. En `Result<T, E>`, representan datos y error; en `LabeledItem<T, L>`, elemento y etiqueta. `V` se utiliza en interfaces como `PropertyEntry<T, V>` para el tipo del valor asociado. El bloque practicó distintas parejas de parámetros, no una función que requiriese simultáneamente `T`, `U` y `V`.

## Restricciones, `keyof` y `T[K]`

`T extends { id: number }` exige que el tipo tenga al menos un `id` numérico; conserva las demás propiedades de `T`. En un parámetro genérico, `extends` expresa una restricción, como en `getItemId` o `findById`.

`keyof T` representa las claves permitidas por el tipo `T`. `K extends keyof T` conecta el parámetro de clave con el tipo del objeto. No es lo mismo el objeto recibido, el nombre de una propiedad y el valor que contiene:

```ts
interface Product {
  id: number;
  category: "Accessories" | "Displays";
}

type ProductKey = keyof Product; // "id" | "category"
type Category = Product["category"]; // "Accessories" | "Displays"

declare function getProperty<T, K extends keyof T>(object: T, key: K): T[K];
```

En esta firma, `object` y `key` son valores de ejecución; `T` es el tipo del objeto, `K` el tipo de la clave y `T[K]` el tipo del valor leído. `object[key]` lee un valor; `T[K]` describe su tipo. Para una llamada con una clave concreta, la misma relación permite tipar el valor buscado o actualizado, como en los ejercicios 21–23.

| Expresión | Qué representa | Si `T` es `Product` y `K` es `"category"` |
|---|---|---|
| `T` | Tipo del objeto completo | `Product` |
| `K` | Tipo de la clave elegida | `"category"` |
| `T[K]` | Tipo del valor de esa propiedad | `"Accessories" \| "Displays"` |
| `T[]` | Array de objetos completos | `Product[]` |
| `K[]` | Array de claves | `"category"[]` |
| `T[K][]` | Array de valores de la propiedad | `("Accessories" \| "Displays")[]` |

Leer `T[K][]` en dos pasos: primero el tipo del valor `T[K]`, después un array de esos valores. No es un array de claves ni de objetos completos. Si la propiedad vale `string | number`, como `MixedItem.value` en el ejercicio 24, el resultado es `(string | number)[]`, no necesariamente `string[]` o `number[]` por separado. Si `K` abarca varias claves, `T[K]` reúne los tipos de sus valores.

## Interfaces genéricas y contratos de salida

Una interfaz genérica es un contrato parametrizado. El parámetro representa lo que indique el argumento utilizado y la interfaz decide cómo se almacena: como un valor, como un array o dentro de otra estructura.

```ts
interface ListResponse<T> {
  items: T[];
  total: number;
}

interface PropertyEntry<T, V> {
  item: T;
  value: V;
}
```

`ListResponse<Product>` ya contiene un array de productos porque declara `items: T[]`. Pasar `Product[]` como argumento produciría un array de arrays en `items`. En cambio, `ApiResponse<T>` declara `data: T`, por lo que el ejercicio 5 utiliza `ApiResponse<Product[]>` para almacenar un array directamente.

En `PropertyEntry<T, V>`, el primer parámetro representa el objeto y el segundo su valor asociado. La interfaz por sí sola no exige que ese valor proceda de una propiedad del objeto: es la función la que conecta ambos mediante `PropertyEntry<T, T[K]>`. Los nombres de parámetros son locales a cada declaración; importa qué argumento se coloca en cada posición.

## Ejercicios finales: 25, 26 y 27

El ejercicio 25 válido es `createLabeledItem`, en `25-create-labeled-item.ts`.

```ts
interface LabeledItem<T, L> {
  item: T;
  label: L;
}

declare function createLabeledItem<T, L>(item: T, label: L): LabeledItem<T, L>;
```

La función conecta dos tipos independientes con un único objeto de salida e infiere ambos al llamarla. Guarda los valores recibidos; no copia profundamente los objetos. Time Complexity: O(1). Space Complexity: O(1), porque crea un contenedor con dos propiedades sin recorrer los datos.

El ejercicio 26 conecta el tipo del elemento y el valor de la propiedad con los dos parámetros de `PropertyEntry`:

```ts
declare function getPropertyEntries<T, K extends keyof T>(
  list: T[],
  property: K,
): PropertyEntry<T, T[K]>[];
```

La sustitución es: primer argumento de la interfaz = `T`; segundo argumento (`V`) = `T[K]`. `PropertyEntry<T, T[K]>` describe una entrada; el `[]` exterior indica que se devuelve un array de entradas, una por elemento mediante `map()`. Para una propiedad `name: string`, cada entrada contiene el objeto completo y un valor `string`. El array y los envoltorios son nuevos, pero `entry.item` conserva la referencia al objeto original. Time Complexity: O(n). Space Complexity: O(n), con n elementos de entrada.

El ejercicio 27 devuelve un único informe que contiene arrays:

```ts
interface FilterReport<T, V> {
  items: T[];
  values: V[];
  totalMatches: number;
}

declare function filterPropertyReport<T, K extends keyof T>(
  list: T[],
  property: K,
  value: T[K],
): FilterReport<T, T[K]>;
```

El retorno es `FilterReport<T, T[K]>`, sin `[]` exterior. La interfaz ya convierte `T` en `T[]` para `items` y `T[K]` en `T[K][]` para `values`. No pasar `T[]` o `T[K][]` como argumentos de la interfaz: eso añadiría un nivel de array no previsto.

Primero se filtran los objetos y después se extrae la propiedad de los resultados con `map()`. Son n comprobaciones y r extracciones, con r coincidencias y r ≤ n: Time Complexity O(n + r) = O(n). Space Complexity O(r), O(n) en el peor caso, para los dos arrays de salida. Los objetos de `items` conservan las referencias originales; sin coincidencias se obtienen arrays vacíos y total 0. El tipo de `values` sigue siendo `T[K][]`: filtrar por un valor no hace que esta firma lo convierta automáticamente en un array de un único literal.

## Métodos de arrays e inmutabilidad

- `map()` produce un array nuevo y su tipo depende del callback: `T[]` al conservar elementos, `T[K][]` al extraer propiedades o `WrappedItem<T>[]` al crear envoltorios. Crear el array no copia automáticamente sus objetos.
- `filter()` crea un array con los elementos seleccionados y conserva sus referencias; en los ejercicios del bloque mantiene `T[]`.
- `find()` devuelve el elemento original o `undefined`, por eso los retornos son `T | undefined`.
- `slice()` copia una parte del array sin clonar sus elementos, como en la paginación.
- `Set` elimina valores duplicados después de extraerlos con `map()`; en el ejercicio 24 se conserva el tipo `T[K]`. Si los valores fueran objetos, la igualdad se basaría en sus referencias, no en comparar todas sus propiedades.
- El spread de un objeto crea una copia superficial: sus propiedades anidadas que sean objetos siguen compartiendo referencias. Una copia del array y una copia de cada objeto son operaciones distintas.
- `createListResponse` y `createSelection` reutilizan incluso el array recibido; sus nuevos contenedores no implican una copia de la lista.
- Las actualizaciones de los ejercicios 17 y 23 copian solo los elementos que cambian y mantienen las referencias restantes. El ejercicio 16 copia todos los objetos: no confundir su implementación con la estrategia de copia selectiva.

Ejemplo reducido de conservación de referencias:

```ts
const original = [{ id: 1, name: "Marc" }];
const copiedArray = original.slice();

copiedArray === original; // false
copiedArray[0] === original[0]; // true
```

Un array nuevo no evita que una mutación posterior de un objeto compartido afecte a ambos arrays. En actualizaciones inmutables se crea un nuevo objeto para lo que cambia y se conservan las referencias de lo demás. Esta idea se relaciona con actualizar estado en React sin mutar el estado anterior; aquí se ha practicado sobre arrays y objetos de TypeScript, no mediante ejercicios nuevos de React.

## Dificultades detectadas

- Al principio costaba distinguir `K` (clave) de `T[K]` (tipo del valor). La distinción ha mejorado, pero debe seguir apareciendo en ejemplos pequeños.
- La lectura de `T[K][]` fue difícil: separar primero el acceso al tipo y después el nivel de array.
- Costó conectar funciones genéricas con interfaces de dos parámetros. Reforzar la sustitución explícita de cada argumento, especialmente cuando `V` pasa a ser `T[K]`.
- En los ejercicios 26 y 27 hubo que corregir los retornos: array de entradas en el 26 frente a un informe con arrays internos en el 27. Las firmas actuales reflejan esas correcciones.
- La propuesta original del ejercicio 25, `groupByProperty`, fue descartada por combinar interfaces anidadas, agrupación, `Map` y optimización algorítmica antes de tiempo. Se sustituyó por `createLabeledItem`. La propuesta descartada no cuenta como ejercicio completado ni como contenido adquirido del bloque; esta mención solo registra la decisión pedagógica.
- Seguir reforzando la lectura de firmas completas y la conexión de varios parámetros. Completar 27 ejercicios no implica dominar todas las combinaciones de generics.

## Próximo paso

Bloque 5 completado tras 27 ejercicios, desde `getFirstItem` hasta `filterPropertyReport`.

Al cerrar este bloque, el siguiente paso fue [Bloque 6 — Utility Types y modelado](BLOQUE_6_TIPOS_UTILITARIOS_Y_MODELADO_CONTEXT.md), desde el Ejercicio 1. Para el punto de continuación actual, consultar [Progreso TypeScript](PROGRESO_TYPESCRIPT.md).

Reforzar generics de forma gradual en ejercicios posteriores: partir de contratos pequeños y conocidos, explicar la relación entre parámetros y añadir una dificultad nueva cada vez. Evitar combinar de golpe firmas complejas, estructuras anidadas, agrupación y optimización algorítmica.

## Notas para el LLM

- No dar la solución completa de un ejercicio salvo que el usuario diga explícitamente "dame la respuesta".
- Dar pistas progresivas cuando haya errores.
- Cuando un ejercicio sea correcto, añadir explicación y complejidad temporal y espacial.
- Incrementar progresivamente la dificultad.
- Priorizar conocimientos útiles para un desarrollador junior y para entrevistas.
- No introducir conceptos avanzados antes de que los fundamentos anteriores estén asentados.
- No tratar todas las combinaciones de generics como completamente dominadas; reforzar `K`, `T[K]`, `T[K][]` y la conexión entre firmas e interfaces.
- Añadir una dificultad nueva cada vez, reutilizando las demás piezas conocidas y evitando repeticiones idénticas sin propósito.
- Antes de aumentar la dificultad, comprobar que el alumno puede identificar el objeto, la clave, el valor y la forma del retorno.
- Mantener la práctica de callbacks tipados y retornos explícitos sin detener el avance del nuevo bloque.
- Presentar primero el nombre del archivo y después el enunciado listo para copiar y pegar, sin adelantar los tipos, firmas o implementación que deba resolver el alumno.
