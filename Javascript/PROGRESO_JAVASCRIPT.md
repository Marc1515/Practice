# JavaScript — Progreso general

## Propósito

Este archivo es el **índice maestro** del plan de aprendizaje de JavaScript.

Un LLM debe leer primero este documento para saber:

1. qué bloques existen;
2. cuáles ya se han trabajado;
3. cuál es el nivel actual;
4. qué documento de contexto debe abrir;
5. cuál es el siguiente ejercicio correcto.

No sustituye a los archivos `BLOQUE_X_..._CONTEXT.md`; resume el estado global y enlaza conceptualmente cada etapa.

---

## Estado global verificado

Fecha de revisión del estado físico original: **2026-09-21**. Nota de progreso de LeetCode actualizada el **2026-12-17**.

- Archivos `.js` presentes físicamente en la carpeta `Javascript`: **195**.
- Distribución física: Bloque 1 = 49, Bloque 2 = 88, Bloque 3 = 11, Bloque 4 = 5, Bloque 5 = 2, Bloque 6 = 40.
- Bloques 1–3: completados según el alcance documentado.
- Bloque 4: en pausa voluntaria después del ejercicio 05.
- Bloque 5: en pausa voluntaria después del ejercicio 02; sus dos ejercicios ya están guardados físicamente.
- Bloque 6: **en progreso; ejercicios 01–40 trabajados**.
- En la carpeta actual del Bloque 6 existen físicamente los archivos `01–40`; los ejercicios `12–40` trabajados y corregidos en conversación ya están guardados como `.js`.
- Último ejercicio completado dentro del itinerario Javascript: **Bloque 6, ejercicio 40 — reusable API request helper**.
- Siguiente ejercicio al retomar este itinerario: **Bloque 6, ejercicio 41**. El foco actual general es LeetCode (ejercicio 36 por seleccionar); consultar `../PROGRESO_PRACTICE.md`.
- Nivel actual aproximado: **intermedio inicial**, con una base sólida para nivel junior en lógica, transformación de datos y asincronía práctica.

---

# Resumen por bloques

| Bloque | Carpeta | Estado | Archivos `.js` presentes | Trabajo alcanzado | Documento de contexto |
|---|---|---|---:|---|---|
| 1 | `01-logica-basica` | Completado | 49 | ejercicios `01–50` con hueco físico en `25` | `BLOQUE_1_LOGICA_BASICA_CONTEXT.md` |
| 2 | `02-logica-con-metodos` | Completado | 88 | hasta `88` | `BLOQUE_2_LOGICA_CON_METODOS_CONTEXT.md` |
| 3 | `03-transformacion-de-datos` | Completado hasta 11 | 11 | hasta `11` | `BLOQUE_3_TRANSFORMACION_DE_DATOS_CONTEXT.md` |
| 4 | `04-patrones-algoritmicos` | En pausa | 5 | hasta `05` | `BLOQUE_4_PATRONES_ALGORITMICOS_CONTEXT.md` |
| 5 | `05-recursion-y-estructuras` | En pausa | 2 | hasta `02` | `BLOQUE_5_RECURSION_Y_ESTRUCTURAS_CONTEXT.md` |
| 6 | `06-javascript-asincrono` | **En progreso** | 40 | **hasta `40` en conversación** | `BLOQUE_6_JAVASCRIPT_ASINCRONO_CONTEXT.md` |
| 7 | `07-problemas-tipo-entrevista` | No iniciado | 0 | pendiente | Pendiente |

---

# Bloque 1 — Lógica básica

## Estado

**Completado.**

## Alcance principal

- loops;
- condicionales;
- contadores y acumuladores;
- arrays/strings por índice;
- nested loops;
- frequency objects;
- min/max tracking;
- streaks;
- comparación con anterior/siguiente;
- running sums;
- early return.

## Complejidad practicada

- O(1)
- O(n)
- O(n + m)
- O(n²)
- O(n × m)
- O(n) space

Leer `BLOQUE_1_LOGICA_BASICA_CONTEXT.md` para detalle.

---

# Bloque 2 — Lógica con métodos

## Estado

**Completado hasta el ejercicio 88.**

## Alcance principal

- `map`, `filter`, `find`, `findIndex`, `findLast`, `findLastIndex`;
- `some`, `every`, `reduce`;
- sorting;
- `Set`;
- métodos de strings;
- `Object.keys/values/entries/fromEntries`;
- mutación/inmutabilidad;
- method chaining;
- spread;
- accumulator objects;
- claves dinámicas;
- agrupaciones y estadísticas.

Leer `BLOQUE_2_LOGICA_CON_METODOS_CONTEXT.md` para detalle.

---

# Bloque 3 — Transformación de datos

## Estado

**Completado hasta el ejercicio 11.**

## Alcance principal

- indexar por ID;
- group by;
- estadísticas agrupadas;
- relaciones entre colecciones;
- lookup objects;
- pre-agregación;
- evitar O(n × m) mediante índices;
- transformaciones O(n + m);
- optional chaining;
- nullish coalescing;
- mutación controlada de acumuladores locales.

Hito importante:

```text
buscar repetidamente dentro de otra colección
O(n × m)

→ construir lookup/pre-agregación una vez
O(n + m)
```

Leer `BLOQUE_3_TRANSFORMACION_DE_DATOS_CONTEXT.md` para detalle.

---

# Bloque 4 — Patrones algorítmicos

## Estado

**En pausa voluntaria** desde 2026-09-15, después del ejercicio 05.

## Practicado

- Frequency Counter;
- anagramas/frecuencias;
- correspondencia de cuadrados;
- Two Pointers desde extremos;
- índices adyacentes;
- arrays ordenados;
- límites de `while`;
- early return;
- O(n) time y O(1)/O(n) space según patrón.

## Práctica posterior en LeetCode (17-12-2026)

Se han trabajado 35 problemas (27 Easy, 8 Medium) en JavaScript y TypeScript, incluidos búsqueda binaria, stacks, Two Pointers de lectura/escritura, Sliding Window fija y variable, Map/Set y Linked Lists. Esto no modifica el recuento ni el punto de retorno del Bloque 4. Consultar [Leetcode/README.md](../Leetcode/README.md) antes de proponer estos patrones como nuevos. Último #049; siguiente ejercicio 36, por seleccionar.

## Pendiente en este bloque específico

- revisión del contrato booleano de `01-same-frequency.js`;
- integrar los patrones ya practicados en LeetCode cuando se retome este bloque;
- colas y otros patrones no trabajados en este itinerario.

Si se retoma, continuar desde el ejercicio **06**.

Leer `BLOQUE_4_PATRONES_ALGORITMICOS_CONTEXT.md`.

---

# Bloque 5 — Recursión y estructuras

## Estado

**En pausa voluntaria**, después de dos ejercicios introductorios.

Archivos físicos:

```text
05-recursion-y-estructuras/01-countdown.js
05-recursion-y-estructuras/02-sum-to-number.js
```

## Practicado

- base case;
- recursive call;
- `return` recursivo;
- call stack introductoria;
- diferencia entre imprimir y devolver;
- comparación recursión vs loop en tiempo/espacio.

Marc decidió no profundizar todavía. Actualización del 29-11-2026: durante la práctica externa de LeetCode (#509 y #070) trabajó recursión ramificada, memoización y Bottom-Up, pero la recursividad no está consolidada. Confunde valores locales con retornos al seguir la pila; solicita pausarla y retomarla en el futuro.

Si se retoma, repasar con trazas cortas de una llamada recursiva, parámetros independientes y propagación de `return`, sin caché inicialmente. Después continuar desde el ejercicio **03**. Consultar también [Leetcode/README.md](../Leetcode/README.md). No cambia el recuento físico del Bloque 5.

Leer `BLOQUE_5_RECURSION_Y_ESTRUCTURAS_CONTEXT.md`.

---

# Bloque 6 — JavaScript asíncrono

## Estado

**En progreso. Ejercicios 01–40 trabajados.**

Último ejercicio completado:

```text
40 — reusable API request helper
```

Siguiente:

```text
41
```

## Fase 1 — Callbacks (01–11)

Practicado:

- callbacks;
- `setTimeout`;
- callbacks success/error;
- early return;
- `break` vs `return`;
- transformación de datos;
- callbacks anidados.

Decisión: no profundizar en callback nesting por legibilidad; pasar a Promises/async-await.

## Fase 2 — Promises (12–19)

Practicado:

- `new Promise`;
- `resolve` / `reject`;
- `.then()` / `.catch()` / `.finally()`;
- estados `pending`, `fulfilled`, `rejected`;
- propagación de valores y errores;
- `return value` vs `return Promise` en chains.

## Fase 3 — Async/Await (20–23)

Practicado:

- `async`;
- `await`;
- `try/catch`;
- rejection → throw al hacer `await`;
- operaciones secuenciales dependientes.

## Fase 4 — Combinadores de Promises (24–30)

Practicado:

- `Promise.all()`;
- `Promise.allSettled()`;
- `Promise.race()`;
- `Promise.any()`;
- array destructuring;
- paralelo vs secuencial;
- combinar una dependencia inicial con tareas posteriores paralelas.

## Fase 5 — Fetch y HTTP (31–38)

Practicado:

- `fetch()`;
- `response.ok`;
- `response.status`;
- `response.json()`;
- `throw new Error()`;
- `error.message`;
- template literals en URLs;
- `GET`;
- `POST`;
- `PATCH`;
- `DELETE`;
- `PUT`;
- `JSON.stringify()`;
- `Content-Type: application/json`;
- `URLSearchParams`;
- query parameters;
- tratamiento específico de `404` antes del error HTTP genérico.

CRUD trabajado:

```text
GET    → Read
POST   → Create
PUT    → Replace
PATCH  → Partial Update
DELETE → Delete
```

## Fase 6 — Helpers reutilizables (39–40)

Practicado:

```js
fetchJson(url)
```

para centralizar:

```text
fetch → response.ok → response.json → return data
```

Después evolucionó a:

```js
requestJson(url, options)
```

para permitir diferentes configuraciones HTTP.

### Concepto más reciente consolidado

`options` es un objeto flexible. Sus propiedades no son obligatorias en JavaScript.

```text
GET
→ normalmente sin body

DELETE
→ normalmente sin body

POST / PUT / PATCH
→ suelen llevar body cuando envían datos
```

`headers` y `body` pueden omitirse cuando no hacen falta.

## Estado físico de archivos

La carpeta actual contiene `01–40` como archivos `.js` del Bloque 6. Los ejercicios `12–40`, resueltos y corregidos en conversación, también están guardados físicamente.

## Contexto detallado

Leer:

```text
BLOQUE_6_JAVASCRIPT_ASINCRONO_CONTEXT.md
```

antes de generar nuevos ejercicios de este bloque.

---

# Bloque 7 — Problemas tipo entrevista

## Estado

No iniciado.

## Objetivo previsto

Integrar conocimientos sin indicar el patrón de antemano:

- interpretar requirements;
- escoger estructura/patrón;
- explicar trade-offs;
- edge cases;
- solución inicial y optimización;
- Time/Space Complexity;
- comunicación del razonamiento.

No empezar este bloque automáticamente mientras Marc quiera continuar el Bloque 6.

---

# Reglas globales para trabajar con Marc

1. **Nunca dar la solución completa** salvo que Marc escriba explícitamente algo equivalente a **"dame la respuesta"**.
2. Si se bloquea, dar pistas progresivas.
3. Revisar su solución antes de avanzar.
4. Cuando la solución sea correcta, proporcionar **en un único bloque de comentario listo para copiar y pegar**:
   - explicación;
   - Time Complexity;
   - Space Complexity;
   - íntegramente en inglés.
5. Subir el nivel progresivamente.
6. Si un concepto cuesta, consolidarlo antes de añadir demasiadas ideas nuevas.
7. No repetir ejercicios literalmente salvo que Marc pida repaso.
8. Distinguir entre solución correcta y solución optimizada.
9. Explicar mutación/inmutabilidad cuando sea relevante.
10. Introducir edge cases progresivamente.
11. En asincronía moderna, preferir `async/await` salvo que el objetivo explícito sea practicar otra sintaxis.
12. Para APIs, no describir automáticamente un `fetch()` como O(1) si la cantidad de datos procesada puede crecer.

---

# Formato global requerido para nuevos ejercicios

Marc prefiere:

1. **nombre de archivo primero**;
2. ejercicio listo para ejecutar;
3. enunciado comentado arriba;
4. llamada de prueba incluida;
5. resultado esperado comentado abajo.

Plantilla:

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

No incluir la solución ni pistas dentro del código inicial salvo que sean imprescindibles para introducir sintaxis nueva.

---

# Cómo debe usar un LLM estos documentos

## Para retomar el itinerario JavaScript (actualmente pausado)

1. Leer `PROGRESO_JAVASCRIPT.md`.
2. Leer `BLOQUE_6_JAVASCRIPT_ASINCRONO_CONTEXT.md`.
3. Continuar desde el ejercicio **41**.
4. No releer todos los `.js` salvo que Marc pida auditar archivos concretos.

## Si Marc pide retomar otro bloque

- Bloque 4 → leer su contexto y continuar desde `06`.
- Bloque 5 → leer su contexto, repasar recursión de forma gradual (retornos, variables locales y pila) y continuar desde `03`.

---

# Estado actual resumido

```text
PUNTO DE RETORNO JAVASCRIPT → Bloque 6: JavaScript asíncrono
COMPLETED IN CONVERSATION → ejercicios 01–40
PHYSICAL FILES IN BLOCK 6 → 01–40
NEXT → ejercicio 41

PAUSED → Bloque 4: Patrones algorítmicos, continuar desde 06
PAUSED → Bloque 5: Recursión y estructuras, continuar desde 03
NOT STARTED → Bloque 7: Problemas tipo entrevista
```

---

# Prompt maestro corto para una nueva conversación/LLM

```text
Lee primero PROGRESO_JAVASCRIPT.md y después el archivo de contexto del bloque actual.
Si retomamos el itinerario JavaScript, continuar el Bloque 6 (JavaScript asíncrono). El foco general actual se indica en PROGRESO_PRACTICE.md. Se han completado en conversación los ejercicios 01–40; el siguiente es el 41. En la carpeta actual están guardados físicamente los archivos 01–40 del Bloque 6.
No me des soluciones completas salvo que diga explícitamente "dame la respuesta". Si me bloqueo, dame pistas progresivas.
Cuando resuelva correctamente un ejercicio, dame explicación + Time Complexity + Space Complexity en un único comentario en inglés listo para copiar.
Los ejercicios nuevos deben venir con nombre de archivo primero, enunciado comentado arriba, llamada de prueba y Expected result comentado abajo.
Mantén una progresión práctica para nivel junior/intermedio inicial y no introduzcas demasiados conceptos nuevos a la vez.
```
