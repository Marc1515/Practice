# JavaScript — Bloque 2: Lógica con métodos

## Propósito de este archivo

Este documento es la **fuente de contexto del Bloque 2** para continuar generando y revisando ejercicios de JavaScript sin tener que volver a leer los 88 archivos individuales.

Cuando un LLM vaya a proponer ejercicios para este bloque, debe leer este archivo primero y asumir que los conceptos indicados aquí **ya han sido practicados**. No debe confundir este bloque con el Bloque 3: aquí se aprenden y combinan métodos de JavaScript y, al final, se introduce agrupación mediante `reduce()`; el Bloque 3 lleva esos patrones a transformaciones de datos más realistas y joins entre colecciones.

---

## Estado actual

- Bloque: **02-logica-con-metodos**
- Lenguaje: **JavaScript**
- Ejercicios encontrados: **88** (`01` a `88`).
- Estado: **completado en el ZIP revisado**.
- Nivel trabajado: básico → básico/intermedio, terminando con `reduce()` sobre objetos, claves dinámicas, agrupación y objetos anidados.
- Objetivo del bloque: aprender **qué método elegir según el resultado deseado**, comprender mutación/inmutabilidad y combinar métodos sin perder de vista Time & Space Complexity.

---

# 1. Idea central del bloque

El estudiante ya no debe resolver todo mediante bucles manuales. Debe poder preguntarse:

- ¿Quiero **transformar todos** los elementos? → `map()`
- ¿Quiero **quedarme con algunos**? → `filter()`
- ¿Quiero **buscar uno**? → `find()` / `findLast()`
- ¿Quiero el **índice** de uno? → `findIndex()` / `findLastIndex()`
- ¿Quiero saber si **alguno** cumple? → `some()`
- ¿Quiero saber si **todos** cumplen? → `every()`
- ¿Quiero convertir muchos valores en **un solo resultado**? → `reduce()`
- ¿Quiero eliminar duplicados? → `Set`
- ¿Quiero ordenar sin modificar el original? → `toSorted()`
- ¿Quiero agrupar/contar/indexar? → `reduce()` con objeto acumulador.

Al final del bloque, el estudiante empieza a elegir por sí mismo el método o combinación apropiada, en lugar de recibir siempre el nombre del método a utilizar.

---

# 2. Métodos de arrays ya practicados

## `map()`

Usado para crear un nuevo array transformando cada elemento.

Patrones conocidos:

```js
numbers.map((number) => number * 2);
users.map((user) => user.name);
```

También se ha usado para crear nuevos objetos sin modificar los originales:

```js
products.map((product) => ({
  ...product,
  price: newPrice,
}));
```

## `filter()`

Usado para conservar solo los elementos que cumplen una condición.

```js
products.filter((product) => product.quantity > 0);
```

Se ha combinado con `map()`, `sort()` y `reduce()`.

## `find()` / `findIndex()`

Se conoce la diferencia:

- `find()` devuelve el elemento o `undefined`.
- `findIndex()` devuelve el índice o `-1`.

## `findLast()` / `findLastIndex()`

Se ha practicado buscar desde el final manteniendo la misma semántica de `find`/`findIndex`.

## `some()` / `every()`

Se conoce el short-circuit conceptual:

- `some()` puede detenerse en el primer `true`.
- `every()` puede detenerse en el primer `false`.

## `reduce()`

Es uno de los conceptos más importantes del bloque.

Se ha utilizado para reducir un array a:

- un número;
- un objeto de frecuencias;
- un objeto agrupado;
- un objeto de estadísticas;
- un producto mínimo/máximo;
- una entrada `[key, value]` ganadora tras `Object.entries()`.

Acumuladores practicados:

```js
0
{}
{ count: 0, total: 0 }
primerElementoDelArray
```

Se entiende que, si no se proporciona valor inicial, `reduce()` utiliza el primer elemento como acumulador y comienza desde el segundo. También se ha visto que un `reduce()` sin valor inicial falla con un array vacío.

## `sort()` / `toSorted()`

Se ha practicado:

```js
a.toSorted((x, y) => x - y);
```

para orden numérico y sorting de objetos por una propiedad.

También se ha usado `sort()` cuando el array sobre el que se aplica ya es un array intermedio nuevo, por ejemplo tras `filter()`/`map()`.

Se conoce que sorting suele dominar con **O(n log n)**.

## Métodos de copia/reemplazo/mutación

Practicados:

- `slice()`
- `splice()`
- `toSpliced()`
- `with()`
- `fill()`
- `toReversed()`
- `concat()`
- `flat()`
- `flatMap()`
- `at()`
- `lastIndexOf()`
- `includes()`

Se ha introducido explícitamente la diferencia entre métodos que **mutan** y métodos que devuelven una copia.

Ejemplos:

- `splice()` → muta.
- `toSpliced()` → no muta.
- `fill()` → muta.
- `toReversed()` → no muta.
- `toSorted()` → no muta.

---

# 3. Métodos de strings ya practicados

Se han trabajado:

- `split()`
- `join()`
- `includes()`
- `startsWith()`
- `endsWith()`
- `replace()`
- `replaceAll()`
- `trim()`
- `toUpperCase()`
- `slice()` aplicado a strings

Patrones conocidos:

- extraer dominio de email;
- extraer extensión de archivo;
- crear iniciales;
- comprobar prefijo/sufijo;
- reemplazar una o todas las apariciones;
- palindrome mediante `split → reverse → join`;
- contar palabras incluyendo tratamiento de espacios extra.

También se entiende que los strings son inmutables: estos métodos producen nuevos strings en lugar de modificar el original.

---

# 4. Objetos y utilidades ya practicadas

## `Object.keys()`

Convierte las claves de un objeto en un array.

## `Object.values()`

Convierte los valores en un array.

## `Object.entries()`

Produce pares:

```js
[
  ["Accessories", 240],
  ["Displays", 700]
]
```

Se ha utilizado especialmente cuando es necesario conservar simultáneamente **clave y valor** para comparar categorías.

## `Object.fromEntries()`

Se ha practicado la operación inversa: construir un objeto desde pares `[key, value]`.

## Propiedades dinámicas

Concepto importante al final del bloque:

```js
acc[product.category]
```

y:

```js
{
  [product.category]: value
}
```

El estudiante ha trabajado la diferencia entre:

```js
[product.category]
```

como computed property dentro de un objeto y un array literal cuando se usa en otro contexto.

---

# 5. `Set` y unicidad

Se ha utilizado `Set` para:

- eliminar duplicados;
- obtener ciudades únicas;
- contar skills únicas.

Patrón conocido:

```js
const unique = new Set(values);
return Array.from(unique);
```

Se entiende que las operaciones de `Set` se consideran promedio O(1) y que construirlo desde `n` elementos suele tratarse como O(n).

---

# 6. Method chaining ya practicado

El estudiante ya ha usado cadenas de métodos de forma intencionada.

Ejemplos conceptuales:

```js
array
  .filter(...)
  .map(...)
  .sort(...);
```

```js
text
  .split(" ")
  .map(...)
  .join("");
```

```js
products
  .filter(...)
  .reduce(...);
```

Se entiende que encadenar métodos no convierte mágicamente varios recorridos en uno; cada método puede realizar su propio recorrido y crear arrays intermedios.

---

# 7. Inmutabilidad ya practicada

Se han utilizado:

- métodos no mutantes modernos (`toSorted`, `toReversed`, `toSpliced`, `with`);
- spread de objetos;
- arrays intermedios antes de `sort()`;
- creación de nuevos objetos en `map()`.

Patrón conocido:

```js
return {
  ...product,
  price: newPrice,
};
```

Al final del bloque también se observó un coste importante:

```js
return {
  ...acc,
  [dynamicKey]: updatedValue,
};
```

puede copiar un acumulador creciente en cada iteración. En ciertos escenarios esto produce **O(n²)** en el worst case, aunque el `reduce()` aparentemente sea un único recorrido.

La mutación controlada de un acumulador local se profundiza en el Bloque 3.

---

# 8. Patrones con `reduce()` ya practicados

## A. Suma simple

```js
values.reduce((total, value) => total + value, 0);
```

## B. Frequency object

```js
values.reduce((acc, value) => {
  if (acc[value] === undefined) {
    acc[value] = 1;
  } else {
    acc[value] += 1;
  }

  return acc;
}, {});
```

## C. Group by

Agrupar usuarios/productos por una propiedad dinámica.

## D. Min / max object

Mantener como acumulador el objeto más barato, caro, joven o viejo.

## E. Multi-value accumulator

Ejemplo conceptual:

```js
{
  productCount: 0,
  totalUnits: 0,
  totalValue: 0
}
```

Permite calcular varias métricas durante el mismo recorrido.

## F. Grouped nested accumulator

Ejemplo:

```js
{
  Accessories: {
    productCount: 3,
    totalUnits: 6,
    totalValue: 240
  }
}
```

Este patrón necesitó refuerzo, especialmente para interiorizar:

```js
acc[product.category].totalUnits
```

## G. Reduce + `Object.entries()` + reduce

Usado para:

1. agrupar/acumular por categoría;
2. convertir el objeto en pares;
3. encontrar el par con mayor valor.

Se aprendió que el acumulador del segundo `reduce()` debe mantener una estructura consistente. Si empieza siendo:

```js
["Accessories", 240]
```

no debe convertirse a un string durante una iteración y luego seguir tratándose como array.

---

# 9. Time & Space Complexity ya trabajada

## `O(n)` time

- `map`, `filter`, `reduce` simples;
- búsqueda lineal;
- crear un `Set`;
- transformar strings linealmente.

## `O(n log n)` time

- sorting general.

## `O(n + m)` time

- concatenar/recorrer dos colecciones independientes.

## `O(1)` extra space

- búsquedas que devuelven un elemento/boolean/index;
- reducciones numéricas con acumulador escalar.

## `O(n)` space

- nuevos arrays de `map`/`filter`;
- arrays de `split`;
- objetos de frecuencias/grupos en worst case;
- `Set` con hasta `n` valores.

## `O(k)`

El estudiante ya ha visto análisis más preciso con `k` como:

- número de elementos copiados;
- número de categorías;
- número de valores únicos;
- longitud de prefijo/sufijo.

## Copiar acumuladores y worst-case `O(n²)`

Concepto introducido al final del bloque:

```js
...acc
```

no es O(1) cuando `acc` crece. Si se copia un objeto de tamaño creciente en cada iteración, la suma de copias puede ser:

```text
1 + 2 + 3 + ... + n = O(n²)
```

Lo mismo puede ocurrir al recrear arrays crecientes mediante spread dentro de un `reduce()`.

---

# 10. Índice de ejercicios realizados

| # | Archivo | Concepto principal |
|---|---|---|
| 01 | `double-numbers.js` | `map()` |
| 02 | `filter-even-numbers.js` | `filter()` |
| 03 | `find-first-negative.js` | `find()` |
| 04 | `find-first-even-index.js` | `findIndex()` |
| 05 | `check-any-negative.js` | `some()` |
| 06 | `check-all-positive.js` | `every()` |
| 07 | `sum-all-numbers.js` | `reduce()` numérico |
| 08 | `convert-names-to-uppercase.js` | `map()` + strings |
| 09 | `remove-short-words.js` | `filter()` por longitud |
| 10 | `check-includes-value.js` | `includes()` |
| 11 | `sort-numbers-ascending.js` | `toSorted()` + comparator |
| 12 | `remove-duplicates-with-set.js` | `Set` + `Array.from()` |
| 13 | `join-words.js` | `join()` |
| 14 | `split-sentence.js` | `split()` |
| 15 | `get-first-elements.js` | `slice()` |
| 16 | `replace-array-section.js` | `splice()` / mutación |
| 17 | `flatten-one-level.js` | `flat()` |
| 18 | `get-object-keys.js` | `Object.keys()` |
| 19 | `get-object-values.js` | `Object.values()` |
| 20 | `get-object-entries.js` | `Object.entries()` |
| 21 | `get-adult-names.js` | `filter()` + `map()` |
| 22 | `find-user-by-name.js` | `find()` con objetos |
| 23 | `check-all-users-adult.js` | `every()` con objetos |
| 24 | `find-user-index.js` | `findIndex()` con objetos |
| 25 | `check-any-user-from-city.js` | `some()` con objetos |
| 26 | `create-object-from-entries.js` | `Object.fromEntries()` |
| 27 | `calculate-total-age.js` | `reduce()` sobre objetos |
| 28 | `get-unique-cities.js` | `map()` + `Set` |
| 29 | `sort-users-by-age.js` | `toSorted()` de objetos |
| 30 | `check-email-domain.js` | `endsWith()` |
| 31 | `check-username-prefix.js` | `startsWith()` |
| 32 | `replace-word.js` | `replace()` |
| 33 | `replace-all-words.js` | `replaceAll()` |
| 34 | `remove-extra-spaces.js` | `trim()` |
| 35 | `get-last-elements.js` | `slice()` negativo |
| 36 | `reverse-array.js` | `toReversed()` |
| 37 | `check-substring.js` | string `includes()` |
| 38 | `merge-arrays.js` | `concat()` |
| 39 | `get-last-index.js` | `lastIndexOf()` |
| 40 | `get-second-last-element.js` | `at()` negativo |
| 41 | `get-all-skills.js` | `flatMap()` |
| 42 | `count-occurrences.js` | `reduce()` contador |
| 43 | `create-frequency-object.js` | `reduce()` + frequency object |
| 44 | `group-users-by-city.js` | `reduce()` + group by |
| 45 | `find-last-adult.js` | `findLast()` |
| 46 | `find-last-adult-index.js` | `findLastIndex()` |
| 47 | `replace-without-mutation.js` | `toSpliced()` |
| 48 | `replace-one-element.js` | `with()` |
| 49 | `fill-array-section.js` | `fill()` y mutación |
| 50 | `get-active-adult-names.js` | `filter → map → sort` |
| 51 | `capitalize-user-names.js` | `map()` + spread object |
| 52 | `create-initials.js` | `split → map → join` |
| 53 | `get-average-age.js` | promedio con `reduce()` |
| 54 | `get-oldest-user.js` | max object con `reduce()` |
| 55 | `get-youngest-user.js` | min object con `reduce()` |
| 56 | `count-unique-skills.js` | `flatMap()` + `Set` |
| 57 | `get-users-with-skill.js` | `filter()` + nested `includes()` |
| 58 | `format-user-id.js` | formateo/string padding |
| 59 | `mask-card-number.js` | string slicing/masking |
| 60 | `check-valid-prefix.js` | múltiples prefijos |
| 61 | `get-domain-from-email.js` | `split()` |
| 62 | `get-file-extension.js` | `split()` + `at()` |
| 63 | `check-palindrome-with-methods.js` | `split → reverse → join` |
| 64 | `count-words.js` | `split()` |
| 65 | `count-words-with-extra-spaces.js` | `trim → split → filter` |
| 66 | `get-longest-word.js` | `split()` + `reduce()` max |
| 67 | `get-shortest-word.js` | `split()` + `reduce()` min |
| 68 | `get-even-squared-numbers.js` | `filter → map` |
| 69 | `get-total-price.js` | `reduce()` suma de propiedad |
| 70 | `get-expensive-product-names.js` | `filter → map` objetos |
| 71 | `get-product-names-sorted.js` | `map → sort` |
| 72 | `get-total-inventory-value.js` | `reduce()` con cálculo derivado |
| 73 | `get-out-of-stock-products.js` | `filter()` objetos |
| 74 | `apply-discount.js` | `map()` + copia inmutable de objetos |
| 75 | `get-discounted-product-names.js` | `filter → map → sort` |
| 76 | `get-cheapest-in-stock-product.js` | `filter → reduce` min |
| 77 | `get-most-expensive-in-stock-product.js` | `filter → reduce` max |
| 78 | `get-average-in-stock-price.js` | `filter → reduce` + promedio |
| 79 | `get-total-stock-units.js` | `reduce()` suma |
| 80 | `get-products-by-category.js` | `filter()` por propiedad |
| 81 | `get-category-summary.js` | accumulator object con 3 métricas |
| 82 | `get-most-valuable-category.js` | group by + `Object.entries()` + max |
| 83 | `get-category-stats.js` | grouped nested accumulator |
| 84 | `group-products-by-category.js` | group by arrays + spread |
| 85 | `count-products-by-category.js` | contador por clave dinámica |
| 86 | `sum-stock-by-category.js` | suma por clave dinámica |
| 87 | `get-most-stocked-category.js` | group by + selección del máximo |
| 88 | `get-most-expensive-by-category.js` | guardar objeto máximo por categoría |

---

# 11. Fortalezas actuales al terminar el bloque

Se debe asumir que el estudiante puede:

1. Elegir entre `map`, `filter`, `find`, `some`, `every` y `reduce` en problemas directos.
2. Encadenar 2–3 métodos de forma razonada.
3. Explicar que varios recorridos secuenciales siguen siendo O(n), aunque tengan distinta constante.
4. Identificar que sorting introduce normalmente O(n log n).
5. Usar `reduce()` con acumulador numérico, objeto y objeto anidado.
6. Construir frequency objects y agrupaciones.
7. Usar claves dinámicas como `acc[value]` y `[value]`.
8. Usar `Object.entries()` cuando necesita conservar clave y valor.
9. Encontrar min/max con `reduce()` sin ordenar todo.
10. Diferenciar métodos mutantes y no mutantes básicos.
11. Crear nuevos objetos mediante spread para mantener inmutabilidad.
12. Reconocer arrays/objetos intermedios y su coste espacial.
13. Entender el papel del valor inicial de `reduce()`.
14. Mantener consistente el tipo/estructura del acumulador durante un `reduce()`.
15. Explicar Time & Space Complexity de las soluciones trabajadas.

---

# 12. Aspectos que necesitaron refuerzo

Un LLM debe conocer estos puntos para no subir la dificultad demasiado rápido si se vuelven a practicar dentro del Bloque 2:

## Claves dinámicas y objetos anidados

Al introducir:

```js
acc[product.category]
```

y estructuras como:

```js
acc[product.category].totalValue
```

fue necesario repetir varios ejercicios (`83`–`88`) para consolidarlo.

## Tipo del acumulador en `reduce()`

Hubo que reforzar que si el acumulador empieza siendo:

```js
["Displays", 700]
```

debe seguir siendo una entrada de la misma forma durante el `reduce()`, y extraer `[0]` solo al final si se quiere la categoría.

## Valor inicial vacío

También se trabajó por qué usar `[]` como acumulador inicial para comparar `acc[1]` produce inicialmente `undefined` y puede impedir que el acumulador llegue a actualizarse.

## Spread y coste

Se introdujo después de resolver correctamente los ejercicios; no debe asumirse que el estudiante domina automáticamente todos los matices de performance de la inmutabilidad.

---

# 13. Conceptos que NO deben darse por dominados solo por este bloque

Aunque se puedan estudiar en fases posteriores, el Bloque 2 por sí solo no implica dominio de:

- joins eficientes entre múltiples colecciones grandes;
- pre-indexación para evitar búsquedas repetidas;
- two pointers formal;
- sliding window;
- stack/queue patterns;
- binary search;
- recursion;
- trees/graphs;
- dynamic programming;
- async/await y Promises;
- event loop;
- estructuras avanzadas de entrevista.

Esos conceptos pertenecen a bloques posteriores.

---

# 14. Reglas pedagógicas para generar nuevos ejercicios del Bloque 2

1. No repetir literalmente los 88 ejercicios listados.
2. Se pueden reutilizar métodos conocidos, pero cambiando el problema o combinándolos de otra forma.
3. No decir siempre qué método usar; en ejercicios de consolidación debe decidirlo el estudiante.
4. No dar la solución antes del intento.
5. Dar pistas graduales si se bloquea.
6. Solo entregar la solución completa si pide explícitamente **"dame la respuesta"**.
7. Tras una solución correcta, proporcionar explicación y Time/Space Complexity en inglés, listas para copiar en comentario.
8. Si el ejercicio busca consolidar `reduce()` con claves dinámicas, mantener la dificultad controlada antes de añadir joins entre colecciones.
9. Introducir edge cases progresivamente: arrays vacíos, empate, ningún elemento filtrado, categorías inexistentes.
10. Señalar cuándo un `reduce()` sin valor inicial depende de que el array no esté vacío.
11. Comparar `sort()` vs `reduce()` para min/max cuando sea pedagógicamente útil.
12. Señalar mutación/inmutabilidad cuando el método elegido la haga relevante.
13. No penalizar una solución clara por hacer dos recorridos lineales si todavía no se ha pedido optimización; después puede proponerse una versión de un solo recorrido.

---

# 15. Formato requerido para nuevos ejercicios

Primero indicar el nombre del archivo.

Después entregar el ejercicio **listo para probar**, con el enunciado comentado arriba y el resultado esperado comentado abajo:

```js
/*
Exercise XX - functionName

Create a function called functionName(...).

[Requirements]
*/

function functionName(...) {
  // Your code here
}

console.log(functionName(...));

/*
Expected result:
...
*/
```

No incluir la solución ni pistas dentro del código salvo petición del estudiante.

---

# 16. Dificultad recomendada si se vuelve a este bloque

El final natural del bloque es **básico-intermedio**.

Los ejercicios nuevos deberían centrarse en:

1. elegir el método adecuado sin indicación explícita;
2. combinar 2–3 métodos;
3. reducir varios valores en un mismo acumulador;
4. agrupar por claves dinámicas;
5. comparar una solución con arrays intermedios frente a una de un solo recorrido;
6. practicar edge cases de `reduce()` y filtros vacíos;
7. reforzar mutación vs inmutabilidad antes de pasar a transformación de datos multi-colección.

Si el estudiante resuelve estos patrones con soltura, lo apropiado es continuar en **Bloque 3**, no alargar indefinidamente el Bloque 2.

---

# 17. Prompt corto recomendado para otro LLM

```text
Lee BLOQUE_2_LOGICA_CON_METODOS_CONTEXT.md antes de generar un ejercicio.
Asume que ya he realizado los 88 ejercicios documentados y no los repitas literalmente.
Mantén una dificultad básico-intermedia y prioriza que yo elija el método adecuado.
No me des la solución salvo que escriba explícitamente "dame la respuesta".
Si me bloqueo, dame pistas progresivas.
Cuando mi solución sea correcta, dame explicación y Time/Space Complexity en inglés listas para copiar.
Entrega cada nuevo ejercicio listo para ejecutar: nombre de archivo, enunciado comentado arriba y resultado esperado comentado abajo.
```
