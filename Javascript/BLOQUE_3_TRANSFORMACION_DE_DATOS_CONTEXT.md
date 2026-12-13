# JavaScript — Bloque 3: Transformación de datos

## Propósito de este archivo

Este documento es la **fuente de contexto del Bloque 3**. Resume el trabajo realizado en `03-transformacion-de-datos` para que un LLM pueda continuar desde el nivel correcto sin releer los 11 ejercicios completos.

Este bloque parte de conocimientos del Bloque 2 (`map`, `filter`, `reduce`, claves dinámicas, agrupación) y los aplica a estructuras más cercanas a problemas reales: catálogos, pedidos, ventas, usuarios, departamentos y relaciones mediante IDs.

---

## Estado actual

- Bloque: **03-transformacion-de-datos**
- Ejercicios encontrados: **11** (`01` a `11`).
- Estado: **completado hasta el ejercicio 11 en el ZIP revisado**.
- Nivel trabajado: intermedio inicial en transformación/agrupación de datos.
- Último ejercicio: `11-get-department-summary.js`.
- Objetivo central: aprender a **estructurar datos para evitar búsquedas repetidas**, realizar agregaciones complejas en uno o pocos recorridos y combinar colecciones mediante lookup objects.

---

# 1. Cambio conceptual respecto al Bloque 2

En este bloque ya no se trata principalmente de aprender qué hace un método.

El objetivo pasa a ser diseñar el flujo de datos:

```text
input
→ index/group/pre-aggregate
→ combine/transform
→ final structure
```

Preguntas que ya se han trabajado:

- ¿Qué clave debería usar para indexar estos datos?
- ¿Necesito guardar un número, un array o un objeto como valor?
- ¿Puedo procesar varias métricas en el mismo recorrido?
- ¿Estoy buscando repetidamente en otro array?
- ¿Puedo crear primero un lookup object y convertir O(u × o) en O(u + o)?
- ¿Qué estructura intermedia hace más sencillo el siguiente paso?

---

# 2. Mutación controlada del acumulador de `reduce()`

A diferencia de varios ejercicios finales del Bloque 2, aquí se practica de forma habitual:

```js
return values.reduce((acc, value) => {
  acc[key] = something;
  return acc;
}, {});
```

El acumulador `{}` se crea localmente para el `reduce()` y se reutiliza.

Se entiende la idea:

> Mutar un acumulador local creado específicamente por la función es normalmente seguro si no se están modificando los objetos/arrays de entrada.

Esto evita copiar repetidamente:

```js
{
  ...acc,
  [key]: value
}
```

y permite que muchas agrupaciones sean O(n) en lugar de llegar a O(n²) por copias crecientes.

También se ha hablado de la diferencia con estado compartido/React, donde la inmutabilidad tiene otras ventajas.

---

# 3. Indexación por ID / lookup objects

Ejercicio 01 introduce explícitamente:

```js
{
  1: product1,
  2: product2,
  3: product3
}
```

Patrón:

```js
acc[product.id] = product;
```

Objetivo:

- transformar una lista en un índice;
- permitir búsquedas promedio O(1) por ID;
- preparar datos para joins posteriores.

Este patrón es fundamental para el bloque.

---

# 4. Group by con arrays

Se ha practicado:

```js
{
  Accessories: ["Mouse", "Keyboard"],
  Displays: ["Monitor"]
}
```

con:

```js
if (acc[category] === undefined) {
  acc[category] = [name];
} else {
  acc[category].push(name);
}
```

Se entiende que `push()` muta el array local almacenado en el acumulador y que, en este contexto, evita recrear/copiar arrays crecientes.

---

# 5. Group by con estadísticas

Se han creado estructuras anidadas como:

```js
{
  Accessories: {
    count: 3,
    totalPrice: 225
  }
}
```

También estructuras más completas:

```js
{
  Accessories: {
    count,
    totalPrice,
    averagePrice,
    mostExpensive
  }
}
```

El estudiante ya ha practicado:

- inicialización en la primera aparición de una clave;
- actualización en apariciones posteriores;
- cálculo incremental de count/total;
- average usando valores actualizados;
- conservar el objeto max/min encontrado;
- guardar arrays dentro de cada grupo.

---

# 6. Varias métricas en un solo recorrido

Ejercicios como `getCategoryStats`, `groupProductsByStockStatus` y `getDepartmentSummary` obligan a mantener varias métricas simultáneamente.

Patrón conceptual:

```text
para cada item:
  localizar grupo
  inicializar si no existe
  actualizar contador
  actualizar suma
  actualizar máximo
  actualizar lista
  derivar promedio
```

Se ha trabajado evitar recorridos separados para cada métrica cuando todas pueden actualizarse durante el mismo paso.

---

# 7. Arrays anidados y `map()` + `reduce()`

`getOrderSummaries` introduce datos anidados:

```js
orders = [
  {
    id,
    customer,
    items: [...]
  }
]
```

Solución trabajada:

- `map()` transforma cada order;
- `reduce()` recorre sus `items`;
- un acumulador objeto calcula `totalItems` y `totalPrice` simultáneamente.

Complejidad expresada de dos formas:

- O(n × m) si `m` es el promedio de items por pedido;
- más precisamente O(n + t), donde `t` es el número total de items entre todos los pedidos.

El estudiante ya ha visto que expresar la complejidad con el **total real de elementos anidados** puede ser más preciso.

---

# 8. Relacionar dos colecciones: versión directa

`getUsersWithOrderTotal` trabaja:

```text
users + orders
```

usando para cada usuario:

```js
orders.filter(...)
```

seguido de `reduce()`.

Esto produce una solución clara pero con:

```text
O(u × o)
```

porque el array completo de orders puede recorrerse para cada user.

Este ejercicio sirve como baseline antes de optimizar.

---

# 9. Pre-agregación para evitar búsquedas repetidas

`getUserOrderStats` es uno de los saltos importantes del bloque.

En lugar de buscar orders para cada usuario:

1. se recorre `orders` una vez;
2. se crea `statsByUser[userId]`;
3. se recorre `users` una vez;
4. cada usuario accede directamente a sus estadísticas.

Resultado:

```text
O(o + u)
```

frente a:

```text
O(o × u)
```

Este patrón debe considerarse **ya introducido y practicado**.

---

# 10. Joins / relaciones mediante IDs

`getCategorySalesSummary` relaciona:

```text
products.id ↔ sales.productId
```

Primero agrupa ventas por `productId` y después utiliza los productos para obtener:

- categoría;
- precio;
- revenue.

El estudiante ya ha practicado el concepto de crear una estructura intermedia indexada por ID antes de combinar datos de dos colecciones.

Aunque todavía no se haya utilizado terminología SQL formal, conceptualmente es una forma de **join en memoria**.

---

# 11. Optional chaining y nullish coalescing

En el ejercicio 10 se utiliza:

```js
bundledSales[product.id]?.quantity ?? 0
```

Se ha visto el patrón:

- `?.` evita fallar si la entrada no existe;
- `??` proporciona un valor por defecto solo cuando el resultado es `null` o `undefined`.

Uso concreto: productos sin ventas deben producir cantidad 0.

Este concepto ha sido utilizado, pero no debe suponerse todavía un dominio exhaustivo de todos los casos de `?.`/`??`.

---

# 12. Condicional ternario dentro de agregaciones

Se han utilizado ternarios para inicializar/actualizar estadísticas condicionadas por estado:

```js
completedOrders: order.status === "completed" ? 1 : 0
```

También para defaults al construir la salida de usuarios.

El estudiante puede leer y escribir ternarios básicos, aunque en lógica muy compleja sigue siendo preferible priorizar claridad.

---

# 13. Patrones concretos ya practicados

## A. Array → index object

```text
products → productsById
```

## B. Array → grouped arrays

```text
products → category → product names
```

## C. Array → grouped statistics

```text
products → category → count/total/average/max
```

## D. Group + classification

```text
category → inStock/outOfStock + totalUnits
```

## E. Nested data summaries

```text
orders → summary per order
```

## F. Naive cross-collection lookup

```text
users.map → orders.filter
```

## G. Optimized lookup/pre-aggregation

```text
orders.reduce → statsByUser
users.map → direct lookup
```

## H. Aggregate first, then enrich/group

```text
sales.reduce by productId
products.reduce by category
```

## I. Multi-metric one-pass group

```text
department → count + total + average + highestPaid + employeeNames
```

---

# 14. Time & Space Complexity ya trabajada

## O(n)

Un `reduce()` sobre una colección con accesos promedio O(1) al acumulador.

## O(n + m)

Dos colecciones procesadas una vez cada una.

Ejemplo:

```text
orders once + users once
```

## O(n × m)

Recorrer una colección completa dentro del procesamiento de cada elemento de otra.

Ejemplo:

```text
users.map(... orders.filter(...))
```

## O(k)

Se usa `k` para número de grupos/IDs únicos cuando es más preciso.

## O(n) space

- index objects;
- grouped arrays;
- result arrays;
- stats objects cuyo tamaño crece con la entrada.

## O(k) space

Cuando solo se guarda una entrada por categoría/departamento/ID único.

## Distinción entre resultado y auxiliary space

En las explicaciones se ha contado normalmente el resultado dentro del Space Complexity. Un LLM puede introducir gradualmente la diferencia entre **output space** y **auxiliary space**, pero debe decir explícitamente cuál convención usa.

---

# 15. Índice de ejercicios realizados

| # | Archivo | Concepto principal |
|---|---|---|
| 01 | `index-products-by-id.js` | array → lookup object por ID |
| 02 | `group-product-names-by-category.js` | group by + arrays + `push()` |
| 03 | `get-category-summary.js` | count + total por categoría |
| 04 | `get-most-expensive-by-category.js` | max object por grupo |
| 05 | `get-category-stats.js` | count + total + average + max |
| 06 | `group-products-by-stock-status.js` | group + clasificación + suma |
| 07 | `get-order-summaries.js` | `map()` externo + `reduce()` de nested items |
| 08 | `get-users-with-order-total.js` | relación users/orders con búsqueda repetida O(u × o) |
| 09 | `get-user-order-stats.js` | pre-agregación por userId, O(o + u) |
| 10 | `get-category-sales-summary.js` | sales por productId + agrupación por category; `?.` / `??` |
| 11 | `get-department-summary.js` | one-pass multi-metric group complejo |

---

# 16. Fortalezas actuales al terminar el ejercicio 11

Se debe asumir que el estudiante puede:

1. Crear un lookup object por ID con `reduce()`.
2. Agrupar datos por una clave dinámica.
3. Guardar números, arrays u objetos como valor de cada grupo.
4. Mutar de forma controlada un acumulador local.
5. Usar `push()` dentro de arrays pertenecientes al acumulador.
6. Mantener varias estadísticas por grupo en un solo recorrido.
7. Guardar el objeto máximo por grupo.
8. Trabajar con arrays anidados usando `map()` + `reduce()`.
9. Reconocer una búsqueda repetida O(u × o).
10. Pre-agregar/indexar para convertirla en O(u + o).
11. Relacionar colecciones mediante IDs.
12. Manejar elementos sin relación mediante valores por defecto.
13. Leer/utilizar `?.` y `??` en un caso práctico.
14. Explicar complejidades usando variables distintas (`u`, `o`, `p`, `s`, `k`).

---

# 17. Conceptos que aún conviene reforzar

## Diseñar la estructura antes de escribir código

Los ejercicios más complejos requieren visualizar primero algo como:

```js
{
  Engineering: {
    employeeCount: 0,
    totalSalary: 0,
    averageSalary: 0,
    highestPaid: null,
    employees: []
  }
}
```

antes de implementar.

## Separar fases de transformación

En problemas con varias colecciones, conviene seguir reforzando:

```text
¿Qué puedo precomputar primero?
¿Qué lookup necesito después?
¿Qué array determina la forma final del resultado?
```

## Complejidad de estructuras anidadas

Se ha trabajado, pero todavía es útil practicar cuándo expresar:

```text
O(n × m)
```

y cuándo es más correcto hablar del número total de elementos internos.

## Edge cases

Conviene seguir introduciendo progresivamente:

- colección vacía;
- grupo con un único elemento;
- IDs sin correspondencia;
- duplicados de ID si el contrato no los prohíbe;
- empate de máximos;
- status desconocido;
- valores 0 válidos;
- productos sin ventas / usuarios sin orders.

---

# 18. Conceptos que NO deben darse por dominados todavía

El Bloque 3 no implica dominio de:

- two pointers;
- sliding window;
- stacks/queues;
- monotonic stack;
- binary search;
- recursion;
- backtracking;
- trees/graphs;
- dynamic programming;
- async/await;
- Promises/event loop;
- patrones algorítmicos avanzados de entrevista.

Esos conceptos pertenecen a los siguientes bloques.

---

# 19. Reglas pedagógicas para generar nuevos ejercicios del Bloque 3

1. No repetir literalmente los 11 ejercicios listados.
2. Mantener problemas de transformación de datos con objetos/arrays realistas.
3. El estudiante debe diseñar la estructura intermedia; no revelarla completa de entrada salvo bloqueo.
4. No dar la solución salvo petición explícita **"dame la respuesta"**.
5. Dar pistas en capas: forma del resultado → clave de lookup → actualización de métricas → optimización.
6. Después de una solución correcta, dar explicación + Time/Space Complexity en inglés listas para copiar.
7. Si aparece una solución O(n × m), aceptarla si es correcta y después preguntar si puede pre-indexarse para O(n + m), siempre que el nivel lo permita.
8. No subir de golpe a patrones formales de Bloque 4 mientras haya dudas sobre lookup/grouping.
9. Alternar entre una colección con nested data y dos colecciones relacionadas por ID.
10. Incluir usuarios/productos sin relación para practicar defaults.
11. Priorizar claridad sobre ternarios excesivamente complejos.
12. Si se muta un acumulador local, comprobar que no se mutan accidentalmente las entradas originales.

---

# 20. Formato requerido para nuevos ejercicios

```js
/*
Exercise XX - functionName

Create a function called functionName(...).

[Requirements]

Do not modify the original input arrays.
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

Primero debe mostrarse el **nombre del archivo** y después el código listo para ejecutar.

---

# 21. Dificultad recomendada después del ejercicio 11

**Nota de continuidad (2026-09-15):** la recomendación de esta sección corresponde al cierre del Bloque 3. Después se trabajaron cinco ejercicios del Bloque 4 y Marc decidió pausarlo para empezar el Bloque 5. Consultar `PROGRESO_JAVASCRIPT.md` para la siguiente acción actual.

El Bloque 3 ya ha llegado a un punto suficiente para pasar al siguiente bloque.

No es necesario añadir decenas de variantes de `group by`.

La progresión natural es **Bloque 4 — Patrones algorítmicos**, empezando suavemente y aprovechando estructuras ya conocidas (`Set`, objects/lookups, arrays) para introducir patrones como:

1. two pointers;
2. sliding window;
3. hash lookup aplicado a búsqueda;
4. stack básico;
5. binary search más adelante.

La dificultad debe aumentar gradualmente, no saltar directamente a LeetCode medium/hard.

---

# 22. Prompt corto recomendado para otro LLM

```text
Lee BLOQUE_3_TRANSFORMACION_DE_DATOS_CONTEXT.md antes de continuar.
He completado los ejercicios 01–11 documentados. No los repitas literalmente.
Asume que conozco reduce(), claves dinámicas, group by, lookup objects, arrays anidados y pre-agregación básica para evitar búsquedas O(n×m).
No me des la solución salvo que escriba explícitamente "dame la respuesta".
Si me bloqueo, dame pistas progresivas.
Cuando mi solución sea correcta, dame explicación y Time/Space Complexity en inglés listas para copiar.
Entrega los ejercicios con nombre de archivo, enunciado comentado arriba y resultado esperado comentado abajo.
```
