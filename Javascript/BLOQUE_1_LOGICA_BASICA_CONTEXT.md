# JavaScript — Bloque 1: Lógica básica

## Propósito de este archivo

Este documento es la **fuente de contexto del Bloque 1** para continuar generando y revisando ejercicios de JavaScript sin tener que volver a leer todos los archivos individuales.

Cuando un LLM vaya a proponer nuevos ejercicios para este bloque, debe leer este archivo primero y asumir que los conceptos indicados aquí **ya han sido practicados**.

---

## Estado actual

- Bloque: **01-logica-basica**
- Lenguaje: **JavaScript**
- Nivel trabajado: fundamentos de lógica algorítmica con dificultad progresiva básica → básica/intermedia.
- Archivos encontrados: **49 ejercicios**.
- Numeración: `01` a `50`, pero **no existe el ejercicio 25 en el ZIP revisado**.
- Objetivo del bloque: resolver problemas principalmente con lógica explícita, `for`, condicionales, variables auxiliares, arrays y objetos; evitar depender de métodos de array de alto nivel para que el razonamiento algorítmico sea visible.

---

# 1. Conceptos de JavaScript ya practicados

## Variables y acumuladores

Se han utilizado variables para mantener estado durante una iteración:

- contadores (`count`)
- sumadores (`total`, `sum`)
- máximos y mínimos (`largest`, `minimum`)
- resultados parciales (`result`, `newArray`, `reversed`)
- booleanos de control (`seen`, `alreadySeen`, `firstLetter`)
- estado de una secuencia (`direction`, `currentStreak`, `longestStreak`)

Patrón conocido:

```js
let total = 0;

for (let i = 0; i < values.length; i++) {
  total += values[i];
}
```

## Bucles `for`

Se domina el uso básico de:

```js
for (let i = 0; i < array.length; i++) {}
```

También se han practicado:

- comenzar desde `i = 1` cuando se compara con el elemento anterior;
- comenzar desde el último índice para recorrer hacia atrás;
- detenerse antes del último elemento para poder consultar `i + 1`;
- dos bucles secuenciales;
- nested loops;
- segundo índice empezando en `i + 1` para evitar comparar un elemento consigo mismo y evitar pares duplicados.

Ejemplo conocido:

```js
for (let i = 0; i < values.length; i++) {
  for (let j = i + 1; j < values.length; j++) {
    // compare a pair
  }
}
```

## Condicionales

Se han practicado:

- `if`
- `if / else`
- `if / else if / else`
- operadores `&&`, `||`, `!`
- comparaciones estrictas `===`, `!==`
- comparaciones numéricas `<`, `>`, `<=`, `>=`
- early return

## Arrays

Se han utilizado arrays para:

- recorrer datos por índice;
- acceder al elemento actual: `array[i]`;
- acceder al anterior: `array[i - 1]`;
- acceder al siguiente: `array[i + 1]`;
- construir arrays de resultado con `push()`;
- copiar/reconstruir arrays manualmente;
- recorrer dos arrays;
- comparar elementos entre arrays.

## Strings

Se han practicado:

- acceso por índice: `text[i]`;
- `text.length`;
- construcción manual de un nuevo string;
- recorrido inverso;
- comparación de caracteres;
- `toUpperCase()` y `toLowerCase()` en ejercicios concretos.

## Objetos como estructuras auxiliares

Se ha practicado ampliamente el patrón de **frequency object / lookup object**.

Patrón conocido:

```js
const frequency = {};

for (let i = 0; i < values.length; i++) {
  if (frequency[values[i]] === undefined) {
    frequency[values[i]] = 1;
  } else {
    frequency[values[i]] += 1;
  }
}
```

También se ha usado un objeto con estructura fija para devolver varios contadores:

```js
{
  positive: 0,
  negative: 0,
  zero: 0
}
```

## Propiedades dinámicas de objetos

Se entiende el acceso:

```js
object[value]
```

para guardar y consultar frecuencias o valores ya vistos.

## `for...in`

Se ha utilizado para recorrer las claves creadas dentro de frequency objects.

## Utilidades básicas ya vistas

- `Math.abs()`
- `parseInt()` / conversión de claves numéricas almacenadas como strings en objetos
- `%` para divisibilidad
- `.length`
- `.push()`
- `.toUpperCase()`
- `.toLowerCase()`

---

# 2. Patrones algorítmicos ya practicados

## A. Acumulación simple — O(n)

Ejemplos:

- sumar elementos;
- calcular promedio;
- contar ocurrencias;
- contar valores mayores que un target;
- contar positivos, negativos y ceros.

El estudiante ya debe reconocer que un único recorrido lineal suele ser `O(n)`.

## B. Maximum / minimum tracking — O(n)

Se ha practicado mantener el mejor valor encontrado hasta el momento:

```js
let largest = values[0];

for (let i = 1; i < values.length; i++) {
  if (values[i] > largest) {
    largest = values[i];
  }
}
```

También:

- segundo valor más grande;
- palabra más larga;
- valor más cercano a cero.

## C. Construcción de un resultado nuevo — O(n) space

Ejemplos:

- invertir array;
- merge de dos arrays;
- quedarse con pares;
- eliminar un valor;
- mover ceros al final;
- rotar un array a la izquierda.

El estudiante ya diferencia, en general, entre:

- modificar solo variables auxiliares → normalmente `O(1)` extra space;
- crear un array/string proporcional a la entrada → normalmente `O(n)` extra space.

## D. Nested loops — O(n²) / O(n × m)

Ya se ha practicado cuándo un problema necesita comparar elementos entre sí.

Ejemplos:

- remove duplicates manual;
- first non-repeated character;
- Two Sum brute force;
- duplicates;
- common elements;
- difference between arrays;
- count pairs.

Se entiende la diferencia entre:

- dos bucles secuenciales: `O(n)` si cada uno es lineal sobre la misma magnitud;
- dos bucles anidados: normalmente `O(n²)`;
- nested loops sobre arrays de tamaños distintos: `O(n × m)`.

## E. Frequency maps / lookup objects — normalmente O(n)

Este es uno de los patrones más importantes ya introducidos.

Se ha utilizado para:

- contar frecuencia de palabras;
- contar frecuencia de caracteres;
- comprobar anagramas;
- encontrar el valor más frecuente;
- sumar valores únicos;
- contar valores distintos;
- encontrar el primer duplicado;
- contar intersecciones únicas.

Idea conocida:

> Usar un objeto permite sustituir ciertos nested loops por búsquedas/actualizaciones promedio O(1), a costa de memoria adicional.

## F. Comparación con el elemento anterior/siguiente

Se ha trabajado el patrón:

```js
values[i] vs values[i - 1]
```

y también:

```js
values[i] vs values[i - 1] and values[i + 1]
```

Aplicado a:

- comprobar si un array está ordenado;
- streak creciente;
- streak decreciente;
- streak de iguales;
- duplicados consecutivos;
- cambios de dirección;
- peaks;
- diferencias entre valores adyacentes.

## G. Current state vs best state

Se ha trabajado mantener simultáneamente:

```js
currentStreak
longestStreak
```

cuando el resultado depende de una secuencia consecutiva.

Ejercicios relacionados:

- longest consecutive/equal streak;
- longest increasing streak;
- longest decreasing streak.

## H. Prefix-like running sum / balance

En `find-balance-index` se practicó:

- calcular primero la suma total;
- mantener `leftSum` incrementalmente;
- derivar `rightSum` sin volver a sumar todo el lado derecho.

Patrón conocido:

```js
rightSum = total - leftSum - numbers[i];
```

Esto evita una solución cuadrática y mantiene el algoritmo en `O(n)`.

## I. Early return

Se ha usado devolver el resultado en cuanto ya no hace falta continuar:

- buscar índice;
- comprobar orden;
- primer duplicado;
- primer carácter no repetido;
- missing number;
- balance index;
- Two Sum cuando se encuentra un par.

---

# 3. Time & Space Complexity ya aprendida

El estudiante ha practicado y explicado en inglés principalmente:

## `O(1)` space

Cuando solo se crean unas pocas variables cuyo número no depende del tamaño de la entrada.

Ejemplos:

- counters;
- maximum/minimum;
- indexes;
- boolean flags.

## `O(n)` time

Un recorrido completo sobre un array o string.

## `O(n + m)` time

Dos entradas independientes, por ejemplo recorrer dos arrays completos.

## `O(n²)` time

Nested loops sobre la misma entrada.

## `O(n × m)` time

Comparar todos los elementos de un array con todos los elementos de otro.

## `O(n)` space

Crear:

- un array proporcional a la entrada;
- un string proporcional a la entrada;
- un frequency object con hasta `n` claves diferentes.

## Matiz ya relevante

En un frequency object, el space puede ser `O(k)`, donde `k` es el número de valores únicos. Como `k <= n`, suele expresarse como `O(n)` en el worst case.

Para alfabetos estrictamente limitados (por ejemplo solo 26 letras), un frequency object puede considerarse `O(1)` space bajo esa restricción.

---

# 4. Índice de ejercicios realizados

| # | Archivo | Concepto principal |
|---|---|---|
| 01 | `reverse-string.js` | recorrer string hacia atrás, construir resultado |
| 02 | `palindrome.js` | reverse + comparación |
| 03 | `count-vowels.js` | contador + condiciones OR |
| 04 | `find-largest.js` | tracking de máximo |
| 05 | `count-occurrences.js` | contador condicionado |
| 06 | `sum-array.js` | acumulador/suma |
| 07 | `remove-duplicates.js` | nested loops + array auxiliar |
| 08 | `second-largest.js` | largest + secondLargest |
| 09 | `first-non-repeated-character.js` | nested loops + frecuencia manual |
| 10 | `count-word-frequency.js` | frequency object |
| 11 | `find-missing-number.js` | secuencia esperada + early return |
| 12 | `two-sum.js` | pares con nested loops |
| 13 | `fizz-buzz.js` | divisibilidad + orden de condiciones |
| 14 | `merge-arrays.js` | dos recorridos + nuevo array |
| 15 | `get-even-numbers.js` | filtrado manual |
| 16 | `find-duplicates.js` | detectar duplicados sin repetir resultado |
| 17 | `find-common-elements.js` | intersección con nested loops |
| 18 | `capitalize-words.js` | state flag + strings |
| 19 | `find-longest-word.js` | máximo basado en `.length` |
| 20 | `is-sorted.js` | comparación actual/siguiente + early return |
| 21 | `count-positive-negative-zero.js` | objeto de contadores |
| 22 | `reverse-array.js` | recorrido inverso + nuevo array |
| 23 | `find-minimum.js` | tracking de mínimo |
| 24 | `count-character-frequency.js` | frequency object |
| 25 | **No presente** | — |
| 26 | `average-array.js` | sum + average |
| 27 | `count-uppercase-lowercase.js` | clasificación de caracteres |
| 28 | `find-index.js` | búsqueda lineal + early return |
| 29 | `remove-value.js` | filtrado manual |
| 30 | `count-greater-than.js` | contador condicionado |
| 31 | `check-anagram.js` | dos frequency objects + comparación |
| 32 | `move-zeros.js` | reconstrucción preservando orden |
| 33 | `find-most-frequent.js` | frequency object + recorrido de claves |
| 34 | `longest-consecutive-streak.js` | current streak / longest streak |
| 35 | `sum-unique-values.js` | frequency object + segundo recorrido |
| 36 | `find-intersection-count.js` | lookup objects + intersección única |
| 37 | `find-difference.js` | nested loops + boolean flag |
| 38 | `count-pairs.js` | nested loops desde `i + 1` |
| 39 | `count-distinct-values.js` | seen object + contador |
| 40 | `find-first-duplicate.js` | seen object + early return |
| 41 | `rotate-array-left.js` | reconstrucción de array |
| 42 | `find-closest-to-zero.js` | `Math.abs()` + minimum tracking |
| 43 | `find-longest-increasing-streak.js` | comparación con anterior + streak |
| 44 | `count-consecutive-duplicates.js` | comparación con anterior |
| 45 | `find-smallest-difference.js` | diferencia absoluta entre adyacentes |
| 46 | `count-direction-changes.js` | state machine simple (`up/down`) |
| 47 | `find-longest-decreasing-streak.js` | streak decreciente |
| 48 | `find-longest-equal-streak.js` | streak de valores iguales |
| 49 | `count-peaks.js` | anterior + actual + siguiente |
| 50 | `find-balance-index.js` | total sum + running left/right sums |

---

# 5. Fortalezas actuales dentro de este bloque

Al proponer ejercicios nuevos, se debe asumir que el estudiante ya puede trabajar con:

1. Un `for` lineal sin ayuda.
2. Contadores y acumuladores.
3. Construcción de un array resultado con `push()`.
4. Recorridos inversos.
5. Comparación del elemento actual con anterior/siguiente.
6. Nested loops sencillos.
7. Uso de `i + 1` en pares para evitar combinaciones duplicadas.
8. Frequency objects básicos.
9. `seen` objects para recordar elementos visitados.
10. Early return.
11. Tracking de mínimo/máximo.
12. Tracking de `current` vs `best` para streaks.
13. Objetos de salida con varios contadores.
14. Cálculo básico de Time Complexity y Space Complexity.
15. Reconocer que nested loops suelen aumentar la complejidad temporal.
16. Reconocer que arrays/objects auxiliares suelen aumentar la complejidad espacial.

---

# 6. Conceptos que NO deben darse por dominados en este bloque

Aunque puedan haberse visto posteriormente en otros bloques, **un ejercicio etiquetado específicamente como Bloque 1 no debe asumir estos conceptos como requisito**, salvo que se quiera introducir uno nuevo de forma explícita:

- `map()`
- `filter()`
- `reduce()`
- `find()` / `findIndex()`
- `some()` / `every()`
- `sort()` como solución principal
- `Set`
- `Map`
- destructuring avanzado
- spread operator como herramienta principal
- recursion
- binary search
- sliding window formal
- two pointers formal/optimizado
- stacks / queues
- linked lists / trees / graphs
- dynamic programming

El Bloque 1 está orientado a **lógica visible y manual**, no a resolver el problema mediante métodos de alto nivel.

---

# 7. Áreas que pueden reforzarse sin subir demasiado el nivel

Los siguientes ejercicios nuevos encajan bien con el bloque y no serían repetición exacta:

## Combinación de patrones ya conocidos

- contador + previous element;
- frequency object + max/min;
- seen object + index;
- running total + condition;
- reconstruir array manteniendo orden;
- comparar vecinos con condiciones algo más ricas;
- mantener dos o tres estados simultáneos;
- encontrar inicio/fin de una streak;
- devolver tanto valor como índice;
- trabajar con arrays de strings usando la misma lógica ya aprendida.

## Edge cases que conviene empezar a practicar

- array vacío;
- array de un solo elemento;
- todos los valores iguales;
- números negativos;
- duplicados del máximo/mínimo;
- empate entre dos candidatos;
- target no encontrado;
- strings vacíos;
- elementos no alfabéticos cuando se clasifican letras.

Estos edge cases deben introducirse progresivamente, no todos a la vez.

---

# 8. Aspectos de las soluciones actuales que un LLM debe conocer

Estos puntos no invalidan el progreso, pero son útiles para decidir próximos ejercicios o revisiones.

## `findMissingNumber`

La implementación actual presupone una secuencia ordenada y consecutiva basada en los valores esperados. Los futuros ejercicios deben indicar claramente las precondiciones.

## `countLetterCase`

La comparación con `toLowerCase()` funciona para las entradas usadas, pero caracteres como espacios, números o símbolos también cumplirían `char === char.toLowerCase()`. Un futuro ejercicio puede reforzar validación de caracteres.

## `findClosestToZero`

La implementación conserva el primero en caso de empate de distancia porque solo reemplaza cuando encuentra una distancia estrictamente menor. Si un enunciado quiere otra regla de empate, debe especificarla.

## `findSmallestDifference`

La implementación practicada compara **elementos adyacentes**, no todas las posibles parejas. Un nuevo ejercicio debe diferenciar claramente entre "adjacent difference" y "smallest difference between any two values".

## `countDirectionChanges`

La implementación actual maneja un estado `up/down`, pero igualdad entre valores puede requerir una regla explícita en ejercicios futuros.

## Complejidad de frequency objects

Las operaciones de propiedad de objeto se consideran promedio `O(1)` para estos ejercicios. Si se hace análisis más formal, debe indicarse que esta es la simplificación habitual en entrevistas y ejercicios algorítmicos.

---

# 9. Reglas pedagógicas para generar nuevos ejercicios del Bloque 1

Un LLM que use este archivo debe seguir estas reglas:

1. **No repetir literalmente** los 49 ejercicios listados.
2. Se puede reutilizar un patrón ya conocido, pero debe cambiar el problema o combinarlo con otro patrón.
3. No dar la solución antes del intento del estudiante.
4. Si el estudiante se bloquea, dar pistas graduales, no el código completo.
5. Solo proporcionar la solución completa si el estudiante pide explícitamente algo equivalente a **"dame la respuesta"**.
6. Después de una solución correcta, explicar el algoritmo y proporcionar **Time Complexity** y **Space Complexity**.
7. Las explicaciones de complejidad deben poder copiarse en comentarios del archivo.
8. Incrementar la dificultad de forma progresiva.
9. Si un concepto todavía cuesta, introducir 1–3 ejercicios de consolidación antes de subir el nivel.
10. En Bloque 1, preferir lógica con `for`, condicionales, variables, arrays y objetos manuales frente a métodos de array de alto nivel.
11. No optimizar inmediatamente una solución correcta si la optimización introduce un patrón que todavía no se ha trabajado; primero asegurar comprensión.
12. Cuando haya una solución `O(n²)` y una mejora `O(n)` usando un patrón ya aprendido (por ejemplo frequency object), puede proponerse como segunda versión del mismo ejercicio.
13. Especificar claramente las precondiciones del problema cuando sean necesarias.
14. Introducir edge cases progresivamente.

---

# 10. Formato recomendado para un nuevo ejercicio

Primero indicar el nombre del archivo.

Ejemplo:

```text
51-example-name.js
```

Después entregar el ejercicio listo para ejecutar:

```js
/*
Exercise 51 - exampleName

Create a function called exampleName(values).

[Clear requirements here]

Do not use map(), filter(), reduce(), Set, or other high-level shortcuts
unless the exercise explicitly introduces them.
*/

function exampleName(values) {
  // Your code here
}

console.log(exampleName([...]));

/*
Expected result:
...
*/
```

No incluir pistas dentro del código salvo que el estudiante las pida.

---

# 11. Dificultad recomendada para continuar este bloque

El estudiante ya ha superado ejercicios completamente elementales. Los nuevos ejercicios deberían situarse aproximadamente en este rango:

**Básico-intermedio**, manteniendo código manual.

Una progresión adecuada sería:

1. combinar dos patrones ya conocidos;
2. añadir un edge case;
3. requerir mantener varios estados simultáneos;
4. comparar una versión brute force con una versión basada en lookup object;
5. introducir gradualmente un nuevo patrón algorítmico sin depender todavía de métodos avanzados.

No conviene volver durante muchas sesiones a ejercicios equivalentes a `sumArray`, `findLargest` o `countOccurrences`, salvo como parte de un problema más grande.

---

# 12. Prompt corto recomendado para usar este archivo con otro LLM

```text
Lee el archivo BLOQUE_1_LOGICA_BASICA_CONTEXT.md antes de proponerme ejercicios.
Quiero seguir practicando exclusivamente el Bloque 1 de JavaScript.
No repitas ejercicios ya realizados y no asumas métodos de arrays de alto nivel que pertenecen a bloques posteriores.
Aumenta la dificultad progresivamente según el estado descrito en el documento.
No me des la solución salvo que escriba explícitamente "dame la respuesta".
Si me bloqueo, dame pistas graduales.
Cuando mi solución sea correcta, dame una explicación y Time/Space Complexity listas para copiar como comentario en el archivo.
Para cada nuevo ejercicio, dame primero el nombre del archivo y después el código listo para probar, con el enunciado comentado arriba y el resultado esperado comentado abajo.
```

---

## Resumen para el LLM

El estudiante ya domina la mecánica básica de iteración manual y ha trabajado con éxito acumuladores, counters, min/max tracking, nested loops, frequency objects, lookup/seen objects, early return, comparación de vecinos, streaks y running sums. El siguiente paso del Bloque 1 no debe ser aprender sintaxis elemental de nuevo, sino **combinar estos patrones y mejorar el razonamiento sobre estados, edge cases y complejidad**, manteniendo todavía una implementación manual y visible.
