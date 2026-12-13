# Bloque 4 — Custom Hooks

## Estado

Completado de forma intencionadamente corta.

Ejercicios completados: 3.

## Objetivo

Aprender a extraer lógica reutilizable de componentes React a custom hooks tipados, entendiendo qué lógica merece abstraerse, qué debe permanecer en el componente y cómo diseñar una API de hook sencilla y predecible.

Este bloque reutilizó patrones ya dominados en los Bloques 2 y 3. Se cierra después de 3 ejercicios porque el concepto principal está comprendido y no se quiere dedicar demasiado tiempo ahora a abstracciones más avanzadas.

## Conceptos practicados

- un custom hook es una función que puede utilizar otros hooks
- reglas de los hooks
- convención `use...`
- extraer estado y efectos reutilizables
- parámetros de un custom hook
- valores devueltos por un custom hook
- hooks que devuelven valores
- hooks que devuelven estado y setters
- custom hooks con TypeScript
- tuplas similares a `useState`
- tipado con `Dispatch<SetStateAction<string>>`
- encapsulación de cleanup y efectos
- separación entre lógica reutilizable y presentación
- evitar abstracciones prematuras

## Ejercicios completados

1. `useDocumentTitle.ts` + `DocumentTitleExample.tsx` — Custom hook sencillo con parámetros, `useEffect` encapsulado y sincronización con `document.title`.
2. `useWindowWidth.ts` + `WindowWidthExample.tsx` — Estado dentro del hook, listener de `resize`, cleanup, misma referencia de función para `addEventListener` y `removeEventListener` y devolución del ancho actual.
3. `useLocalStorage.ts` + `LocalStorageExample.tsx` — Parámetros `key` e `initialValue`, lectura inicial desde `localStorage`, fallback con `??`, estado persistente, escritura mediante `useEffect` y devolución de una tupla similar a `useState`, tipada con `Dispatch<SetStateAction<string>>`.

## Práctica avanzada aplazada

No se han realizado:

- `useDebounce`.
- `useFetchUser`.
- Composición avanzada de custom hooks.
- Custom hooks genéricos avanzados.

Estos conceptos quedan aplazados, no abandonados, para una futura revisión cuando haya más experiencia práctica con React. No se consideran carencias que bloqueen la progresión actual.

## Próximo paso

Después de cerrar este bloque se completó el Bloque 5 — `useRef` con 5 ejercicios.

Primer ejercicio pendiente actual: Bloque 8 — Ejercicio 1 — `ThemeContextExample.tsx`.

Para la ruta activa, consultar [Progreso React](PROGRESO_REACT.md) y el [contexto del Bloque 8 — Context API](BLOQUE_8_CONTEXT_API_CONTEXT.md).

## Criterios de progresión

El alumno ha entendido:

- que un custom hook es una función normal que puede usar otros hooks;
- que su nombre debe comenzar por `use`;
- cómo utilizar parámetros y valores devueltos, incluyendo estado y setters;
- cómo encapsular effects y cleanup;
- que abstraer lógica no significa necesariamente abstraer JSX;
- que un hook debe tener una responsabilidad clara;
- que extraer lógica repetida es preferible a crear abstracciones sin necesidad.

## Notas para el LLM

- No subir demasiado la dificultad de golpe; si un ejercicio resulta demasiado complejo, simplificarlo manteniendo el objetivo conceptual.
- No proporcionar la solución completa salvo que el usuario diga explícitamente `dame la respuesta`.
- Dar pistas progresivas y revisar cada intento.
- No adelantar código completo innecesariamente; corregir primero el código del alumno antes de introducir conceptos nuevos.
- Dar primero nombre de archivo y después enunciado.
- Reutilizar patrones ya conocidos cuando haga falta extraer lógica, sin añadir varios conceptos nuevos a la vez.
- Incrementar dificultad gradualmente y evitar dedicar demasiados ejercicios a un concepto ya comprendido.
- No alargar el bloque si los conceptos principales ya están comprendidos.
- Priorizar React útil para trabajo real y entrevistas junior/intermediate.
- Los custom hooks avanzados quedan aplazados, no abandonados; no exigirlos para continuar la ruta activa.
- Tras un ejercicio correcto, dar primero una breve explicación conversacional de lo conseguido y de la idea clave; después proporcionar la documentación lista para copiar y pegar.
- Cada línea interior del comentario debe comenzar por ` * `, incluidas las líneas de separación; conservar los delimitadores `/**` y ` */`.
- Presentar la documentación en un bloque de código Markdown con botón de copiar que contenga únicamente el comentario JSDoc con Explicación, Time Complexity y Space Complexity. No incluir dentro del bloque texto introductorio ni conclusiones ajenas a la documentación.

```text
/**
 * Explicación:
 * ...
 * 
 * Time Complexity:
 * ...
 * 
 * Space Complexity:
 * ...
 */
```
