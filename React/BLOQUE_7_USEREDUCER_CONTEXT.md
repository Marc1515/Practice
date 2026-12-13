# Bloque 7 — useReducer

## Estado

Completado; cerrado intencionadamente con 4 ejercicios.

Ejercicios completados: 4.

## Objetivo

Comprender `useReducer` como alternativa a `useState` cuando el estado tiene múltiples transiciones relacionadas o una lógica de actualización más compleja. Aprender a estructurar esas transiciones sin presentarlo como sustituto de `useState` para todos los casos.

## Conceptos practicados

- `useReducer`
- función reducer y `reducer(state, action)`
- `state`
- `dispatch`
- acciones y `type`
- payloads
- tipado de acciones con TypeScript
- discriminated unions y narrowing mediante `action.type`
- switch exhaustivo
- estado inicial
- actualizaciones inmutables
- múltiples propiedades relacionadas
- diferencias entre `useState` y `useReducer`
- cuándo usar uno u otro

No introducir todavía Redux, reducers globales, middleware, arquitecturas complejas ni state machines avanzadas.

## Ejercicios completados

1. `ReducerCounter.tsx` — Primer contacto con `useReducer`, `state`, `dispatch`, función reducer, acciones y `action.type`. Se practicaron discriminated unions, switch exhaustivo y acciones `increment`, `decrement` y `reset` sin payload. Se distinguió modificar el estado de devolver el siguiente estado y se comprendió `useReducer` como alternativa más estructurada cuando existen múltiples transiciones relacionadas.
2. `ReducerWithPayload.tsx` — Acciones con payload, discriminated unions con estructuras diferentes y narrowing de TypeScript mediante `action.type`. Enviar información adicional mediante `dispatch`, por ejemplo `dispatch({ type: "add", payload: amount })`, convertir inputs numéricos de string a number y combinar un `useState` simple para el input con un `useReducer` para la lógica principal. No todas las acciones necesitan payload.
3. `ReducerForm.tsx` — Estado objeto con varias propiedades relacionadas, `FormState`, `initialState` y acciones `set_name`, `set_email`, `submit` y `reset`. Se practicaron payloads string, spread operator, actualizaciones inmutables, reutilización de `initialState` y formulario controlado mediante reducer. Se comprendió que no debe hacerse `state.name = action.payload`, sino devolver un nuevo objeto como `{ ...state, name: action.payload }`. Este caso mostró cuándo un reducer puede ser más claro que múltiples `useState`.
4. `ReducerList.tsx` — Estado array `Task[]`, acciones `add`, `remove` y `reset` con payloads distintos. Añadir de forma inmutable con `[...tasks, action.payload]`, eliminar mediante `tasks.filter((task) => task.id !== action.payload)` y resetear la lista. Se practicaron IDs mediante `Date.now()`, validación con `trim()`, limpieza del input después de añadir y keys correctas en listas. Se combinó `useState` para el input simple con `useReducer` para una colección con múltiples operaciones.

## Conceptos consolidados

El alumno comprende qué es un reducer, qué representan `state` y `action`, qué hace `dispatch` y cómo se calcula el siguiente estado.

Flujo aprendido:

`dispatch(action)` → `reducer(state, action)` → nuevo estado → nuevo render.

También comprende:

- acciones con y sin payload;
- discriminated unions y narrowing mediante `action.type`;
- actualizaciones inmutables;
- reducers con números, objetos y arrays;
- cuándo combinar `useState` y `useReducer`.

## Filosofía del bloque

`useReducer` es una herramienta para estructurar transiciones de estado. No debe transmitirse la idea de que es mejor que `useState`.

- Estado simple e independiente → normalmente `useState`.
- Varias transiciones relacionadas o lógica más compleja → `useReducer` puede aportar claridad.

Su principal ventaja es centralizar la lógica de transición del estado. No es una opción superior a `useState`; cada herramienta puede aportar claridad según las necesidades del estado.

Si un ejercicio resulta demasiado complejo, simplificarlo manteniendo su objetivo conceptual. No subir la dificultad de golpe ni añadir arquitectura sin una necesidad real.

## Resultado del bloque

Bloque completado con 4 ejercicios. Los conceptos principales ya se han comprendido y un quinto ejercicio sería demasiado repetitivo; se cierra intencionadamente sin añadir un integrador.

Redux, middleware, reducers globales, state machines y arquitecturas avanzadas quedan fuera del alcance actual.

## Próximo paso

Bloque 8 — Context API, preparado; 0 ejercicios completados.

Primer ejercicio pendiente: Bloque 8 — Ejercicio 1 — `ThemeContextExample.tsx`.

Ruta activa: React → Bloque 8 → Context API → Ejercicio 1 — `ThemeContextExample.tsx`.

Contexto: [Bloque 8 — Context API](BLOQUE_8_CONTEXT_API_CONTEXT.md).

## Notas para el LLM

- No proporcionar la solución completa salvo que el usuario diga explícitamente `dame la respuesta`.
- Dar pistas progresivas y revisar cada intento.
- No adelantar código completo innecesariamente; corregir primero el código del alumno antes de introducir conceptos nuevos.
- Dar primero nombre de archivo y después enunciado.
- Incrementar dificultad gradualmente, sin subirla demasiado de golpe.
- Si un ejercicio resulta demasiado complejo, simplificarlo manteniendo el objetivo conceptual.
- Priorizar React útil para entrevistas junior/intermediate y trabajo real.
- No alargar el bloque: está cerrado con 4 ejercicios y no se necesita un quinto ejercicio repetitivo.
- Utilizar reducers en ejercicios posteriores cuando aporten claridad; comprender Context de forma aislada antes de combinarlo con `useReducer`.
- Enseñar `useReducer` como una alternativa para estructurar transiciones, no como una opción superior ni un reemplazo general de `useState`.
- Priorizar ejercicios pequeños antes de reducers con objetos o arrays complejos; no introducir Redux ni arquitectura avanzada.
- Los custom hooks avanzados y los patrones avanzados de refs siguen aplazados; no exigirlos para avanzar.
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
