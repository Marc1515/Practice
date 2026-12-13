# JavaScript — Bloque 5: Recursión y estructuras

## Propósito

Este documento resume lo trabajado en el Bloque 5 para que un LLM pueda retomarlo sin releer toda la conversación. Diferencia lo realmente practicado de lo que estaba previsto para el bloque. Para conocer qué bloque se trabaja ahora, leer primero [PROGRESO_JAVASCRIPT.md](PROGRESO_JAVASCRIPT.md).

## Estado actual

- Fecha de revisión original: **2026-09-21**; actualización del aprendizaje externo: **2026-11-29**.
- Ejercicios trabajados en conversación: **2**, numerados `01` y `02`.
- Archivos `.js` del Bloque 5 presentes en el ZIP: **2**.
- Ejercicios trabajados:
  - `01-countdown.js` — cuenta regresiva mediante recursión.
  - `02-sum-to-number.js` — suma acumulada mediante retornos recursivos.
- Estado: **en pausa voluntaria; no completado**.
- Marc considera que, para su nivel junior actual, no necesita profundizar todavía en recursión y estructuras recursivas. Prefiere aparcar el bloque y retomarlo más adelante.
- No asumir dominio de árboles, backtracking, recursión ramificada, stacks/queues explícitas ni estructuras recursivas avanzadas.
- Si se retoma este bloque, continuar desde el ejercicio **03** después de un repaso gradual de `base case`, `recursive call`, `call stack`, variables locales y propagación de retornos. Ver actualización al final.

Los dos ejercicios trabajados están ahora guardados físicamente en el ZIP dentro de `05-recursion-y-estructuras/`.

---

## 1. Punto de partida real

Marc empezó el bloque sin experiencia práctica con recursión. Al plantear el primer ejercicio indicó que no sabía cómo resolverlo sin loops, por lo que la introducción tuvo que hacerse desde cero.

La idea inicial trabajada fue:

```text
Un loop repite código mediante una estructura iterativa.
La recursión puede repetir trabajo haciendo que una función se llame a sí misma.
```

Se introdujeron dos piezas esenciales:

- **Base case:** condición que detiene las llamadas recursivas.
- **Recursive case / recursive call:** llamada a la misma función con una entrada que se acerca al caso base.

También se introdujo de forma práctica el concepto de **call stack**: cada llamada pendiente ocupa memoria hasta que se alcanza el caso base y las llamadas pueden terminar o resolver sus retornos.

No asumir todavía una comprensión profunda del modelo de ejecución interno; se ha visto a nivel introductorio.

---

## 2. Ejercicio 01 — Countdown

Nombre usado en conversación:

```text
01-countdown.js
```

Objetivo: imprimir los números desde un entero positivo hasta `1` usando recursión y sin loops.

### Conceptos trabajados

- Una función puede llamarse a sí misma.
- La llamada recursiva debe modificar la entrada para acercarse al caso base.
- El caso base debe comprobarse **antes** de realizar otra llamada recursiva.
- Una función que solo produce efectos con `console.log` no necesita devolver el resultado de la llamada recursiva.
- `return;` puede utilizarse únicamente para detener la ejecución.

La estructura final explicada fue conceptualmente:

```js
function countdown(number) {
  if (number === 0) {
    return;
  }

  console.log(number);
  countdown(number - 1);
}
```

### Dificultad observada

Marc intentó inicialmente:

```js
countdown(number--);
```

Se explicó que el post-decremento `number--` entrega primero el valor actual y lo decrementa después. En una nueva llamada que recibe el valor anterior, esto puede provocar que la recursión no avance hacia el caso base.

Se reforzó la diferencia entre:

```js
number--
```

y:

```js
number - 1
```

El segundo calcula un valor menor para la nueva llamada sin depender del efecto lateral del post-decremento.

Marc necesitó varias pistas y finalmente pidió explícitamente **“dame la respuesta”**, por lo que se mostró la solución completa. No registrar este ejercicio como resuelto de forma autónoma.

### Complejidad trabajada

- **Time Complexity: O(n)** — una llamada por cada valor hasta llegar a `0`.
- **Space Complexity: O(n)** — las llamadas pendientes ocupan la call stack.

Este ejercicio sirvió para remarcar que una solución recursiva puede tener O(n) de espacio aunque no cree arrays u objetos crecientes.

---

## 3. Ejercicio 02 — Sum to Number

Nombre usado en conversación:

```text
02-sum-to-number.js
```

Objetivo: devolver la suma de todos los números desde `n` hasta `1` utilizando recursión.

Ejemplo conceptual:

```text
sumToNumber(3)
= 3 + sumToNumber(2)
= 3 + 2 + sumToNumber(1)
= 3 + 2 + 1 + sumToNumber(0)
= 6
```

### Conceptos nuevos trabajados

Este ejercicio añadió una diferencia importante respecto al anterior: la llamada recursiva ya no solo ejecuta una acción, sino que **devuelve un valor que la llamada anterior necesita para construir su propio resultado**.

Se practicó:

- devolver un valor desde el caso base;
- usar el valor devuelto por una llamada recursiva;
- construir el resultado al volver de las llamadas;
- entender que no hace falta una variable acumuladora compartida para este patrón;
- diferenciar imprimir (`console.log`) de devolver (`return`).

La solución obtenida por Marc fue:

```js
function sumToNumber(number) {
  if (number === 0) {
    return number;
  }

  return number + sumToNumber(number - 1);
}
```

`return number` en el caso base equivale aquí a devolver `0`, porque la condición garantiza que `number === 0`.

### Dificultades observadas

En el primer intento se declaró:

```js
let total;
```

y se intentó acumular con esa variable. Se explicó que:

- una variable declarada sin valor empieza como `undefined`;
- `undefined + number` produce `NaN`;
- cada llamada recursiva tiene su propio contexto y sus propias variables locales;
- para este problema resulta más natural devolver `number + resultado_de_la_siguiente_llamada`.

En el siguiente intento Marc escribió correctamente la relación:

```js
number + sumToNumber(number - 1);
```

pero sin `return`. Tras una pista sobre la propagación del resultado, corrigió tanto el caso base como el retorno recursivo y obtuvo la solución correcta.

Este ejercicio sí muestra una comprensión inicial del patrón tras recibir pistas progresivas.

### Complejidad trabajada

- **Time Complexity: O(n)** — una llamada recursiva por cada valor hasta `0`.
- **Space Complexity: O(n)** — las llamadas quedan pendientes en la call stack hasta alcanzar el caso base.

---

## 4. Call stack: nivel realmente introducido

Se explicó que, en una llamada como:

```text
sumToNumber(3)
```

las llamadas se van apilando conceptualmente:

```text
sumToNumber(3)
→ sumToNumber(2)
→ sumToNumber(1)
→ sumToNumber(0)
```

Al alcanzar el caso base, los resultados vuelven en sentido contrario.

Para el nivel actual es suficiente entender:

- cada llamada espera a que termine la siguiente cuando necesita su resultado;
- esas llamadas pendientes consumen memoria;
- una profundidad de `n` llamadas suele implicar O(n) de espacio de pila.

No se ha trabajado todavía stack overflow en profundidad, tail recursion, optimización de llamadas de cola ni detalles del engine de JavaScript.

---

## 5. Recursión frente a loops y métodos

Marc preguntó qué ventaja tiene la recursión frente a loops o métodos.

Se explicó que la recursión **no es automáticamente mejor**. Para problemas lineales sencillos, un loop suele ser más simple y usar menos memoria.

Ejemplo conceptual para una suma lineal:

```text
Loop:
Time O(n)
Space O(1)

Recursión:
Time O(n)
Space O(n)
```

La ventaja principal de la recursión aparece cuando el problema tiene una estructura naturalmente recursiva, por ejemplo:

- árboles;
- carpetas dentro de carpetas;
- estructuras anidadas;
- DFS;
- divide and conquer;
- determinados problemas de backtracking.

Estos casos solo se mencionaron como contexto. **No cuentan como contenidos practicados ni dominados.**

---

## 6. Decisión pedagógica al cerrar el bloque

Marc decidió aparcar este bloque porque considera que, para su nivel junior actual, probablemente no utilizará mucho recursión avanzada y prefiere dedicar tiempo a otros temas de JavaScript.

Esta decisión es razonable dentro de su progresión actual. Al retomarlo no conviene saltar directamente a árboles o backtracking. Primero debería consolidarse con uno o dos ejercicios sencillos que requieran:

1. identificar el base case;
2. hacer que la entrada se acerque al base case;
3. seguir qué llamadas quedan pendientes;
4. comprender cómo vuelve un valor a través de los `return`.

Después podría avanzarse progresivamente a arrays/strings recursivos y, más adelante, estructuras como árboles.

---

## 7. Time & Space Complexity resumidas

| Ejercicio trabajado | Time Complexity | Space Complexity | Motivo |
|---|---|---|---|
| `01-countdown.js` | O(n) | O(n) | Una llamada por número; profundidad lineal de la call stack |
| `02-sum-to-number.js` | O(n) | O(n) | Una llamada por número; cada llamada espera el resultado de la siguiente |

Punto clave ya introducido:

> En recursión, no basta con mirar las variables creadas dentro de una llamada. También hay que tener en cuenta cuántas llamadas simultáneas permanecen en la call stack.

---

## 8. Qué NO debe asumir un LLM

Todavía no se ha practicado dentro de este bloque (ver actualización al final para LeetCode):

- recursión sobre arrays o strings;
- recursión con más de una llamada por nivel;
- Fibonacci recursivo;
- divide and conquer implementado;
- binary search recursivo;
- árboles;
- DFS/BFS implementados;
- backtracking;
- pilas y colas como estructuras explícitas;
- memoization;
- dynamic programming;
- tail recursion.

Que estos conceptos aparezcan como posibles aplicaciones no significa que Marc los conozca o los haya practicado.

---

## 9. Cómo retomar este bloque

Si Marc decide volver al Bloque 5:

1. Leer primero `PROGRESO_JAVASCRIPT.md` y este archivo.
2. Revisar con ejemplos pequeños `base case`, `recursive call`, `call stack`, parámetros independientes y propagación de `return`; comprobar comprensión con predicciones antes de introducir nuevas estructuras.
3. No repetir literalmente `countdown` ni `sumToNumber` salvo que pida repaso.
4. Continuar desde el ejercicio **03** con una dificultad pequeña.
5. Dar pistas progresivas y nunca la solución completa salvo petición explícita.
6. Cuando la solución sea correcta, entregar **explicación + Time Complexity + Space Complexity juntas en un único bloque de comentario en inglés**, listo para copiar y pegar.

El Bloque 5 queda **PAUSED**, no completado.


---

## 10. Actualización — práctica externa de LeetCode (29-11-2026)

El Bloque 5 sigue PAUSADO y conserva sus dos archivos originales. Fuera de este bloque se practicó Fibonacci (#509), Climbing Stairs (#070), factorial y trazas de recursividad. Consultar [Leetcode/README.md](../Leetcode/README.md) para el detalle de implementaciones y su estado físico.

- Recursión con dos llamadas por nivel, memoización con un `Map` compartido y Bottom-Up optimizado: practicados, pero no asumir comprensión autónoma de la recursión.
- El alumno pudo predecir correctamente un countdown con logs antes y después de la llamada y seguir Climbing Stairs con ayuda, incluyendo el llenado de la caché.
- Al introducir variables locales adicionales y un retorno acumulado, confundió el valor local `value` con el resultado de la llamada recursiva anterior. También necesitó ayuda para distinguir claves (argumentos) de valores (resultados) y el orden de evaluación de las dos ramas.
- Último mini ejercicio pendiente: `calculate(n)` con caso base `return 1`, `value = n * 2` y `result = value + calculate(n - 1)`. No se terminó la traza de los retornos de n=2 y n=3.

**Decisión del alumno:** dejar la recursividad como repaso futuro y continuar con otros temas. No exigir terminar el mini ejercicio ahora, no repetir Fibonacci de memoria y no introducir árboles recursivos hasta reforzar estos fundamentos. Cuando decida retomarla, empezar con trazas pequeñas de una única llamada, separar descenso y unwinding y comprobar explícitamente qué devuelve cada llamada. No proporcionar soluciones completas salvo petición expresa.
