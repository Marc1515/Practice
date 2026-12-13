# Progreso React

## Estado actual

Tecnología principal: React + TypeScript.

Estado actual: React pausado temporalmente después del Ejercicio 4 del Bloque 8.

Bloques completados: 1, 2, 3, 4, 5, 6 y 7.

Ejercicios React completados: 53.

Bloque actual: 8 — Context API.

Estado del Bloque 8: PAUSADO / INCOMPLETO; 4 ejercicios completados. No se considera terminado.

Último ejercicio completado: Bloque 8 — Ejercicio 4 — Auth Context.

Primer ejercicio pendiente: Bloque 8 — Ejercicio 5 — `useAuth.ts`.

## Bloques

- [x] Bloque 1 — [Componentes, props y renderizado](BLOQUE_1_COMPONENTES_PROPS_Y_RENDERIZADO_CONTEXT.md) — 5 ejercicios completados.
- [x] Bloque 2 — [Estado local y formularios controlados](BLOQUE_2_ESTADO_LOCAL_CONTEXT.md) — 11 ejercicios completados.
- [x] Bloque 3 — [Effects y ciclo de vida](BLOQUE_3_EFFECTS_Y_CICLO_DE_VIDA_CONTEXT.md) — 16 ejercicios completados.
- [x] Bloque 4 — [Custom Hooks](BLOQUE_4_CUSTOM_HOOKS_CONTEXT.md) — 3 ejercicios completados; bloque corto y deliberado.
- [x] Bloque 5 — [useRef](BLOQUE_5_USEREF_CONTEXT.md) — 5 ejercicios completados.
- [x] Bloque 6 — [useMemo y useCallback](BLOQUE_6_USEMEMO_USECALLBACK_CONTEXT.md) — 5 ejercicios completados.
- [x] Bloque 7 — [useReducer](BLOQUE_7_USEREDUCER_CONTEXT.md) — 4 ejercicios completados; cierre intencionado sin quinto ejercicio repetitivo.
- [ ] Bloque 8 — [Context API](BLOQUE_8_CONTEXT_API_CONTEXT.md) — PAUSADO después del Ejercicio 4; 4 ejercicios completados. Bloque incompleto.

## Ruta de continuación

React → Bloque 8 → Context API → Ejercicio 5 → `useAuth.ts`.

Punto exacto para retomar: Context API → custom hook seguro `useAuth`. React permanece pausado temporalmente; el ejercicio solo se había empezado conceptualmente y no se ha implementado.

Contexto: [Bloque 8 — Context API](BLOQUE_8_CONTEXT_API_CONTEXT.md).

La planificación de más alto nivel se recoge en [ROADMAP_FULLSTACK.md](../ROADMAP_FULLSTACK.md).

## Resumen del progreso

### Bloque 1 — Componentes, props y renderizado

Completado con 5 ejercicios. Se practicaron componentes funcionales, props tipadas, composición, renderizado condicional, listas, keys y callbacks hijo-padre.

### Bloque 2 — Estado local y formularios controlados

Completado con 11 ejercicios. Se practicaron `useState`, actualizaciones funcionales, inmutabilidad, arrays y objetos en estado, inputs controlados, eventos tipados, `keyof`, indexed access types y estado derivado.

### Bloque 3 — Effects y ciclo de vida

Completado con 16 ejercicios. Se practicaron dependency arrays, cleanup, Strict Mode, timers, listeners, fetch, errores, `AbortController`, debounce, localStorage, autosave, polling básico y seguro, race conditions y dependencias necesarias frente a redundantes.

El ejercicio final `UserSearchDashboard.tsx` integró controlled input, debounce, fetch, cancelación, loading, error, cleanup, renderizado con `&&` y estado derivado.

### Bloque 4 — Custom Hooks

Completado con 3 ejercicios: `useDocumentTitle.ts` / `DocumentTitleExample.tsx`, `useWindowWidth.ts` / `WindowWidthExample.tsx` y `useLocalStorage.ts` / `LocalStorageExample.tsx`.

Se practicaron extracción de lógica React reutilizable, convención `use...`, parámetros, valores devueltos, separación entre lógica y presentación, effects encapsulados, listeners con cleanup y hooks que devuelven estado y setters. El último ejercicio incluyó lectura inicial de `localStorage`, fallback con `??`, persistencia mediante `useEffect` y una tupla tipada con `Dispatch<SetStateAction<string>>`.

El bloque fue corto y deliberado: el concepto principal está comprendido y se cierra para avanzar sin dedicar demasiado tiempo ahora a abstracciones avanzadas. `useDebounce`, `useFetchUser`, la composición avanzada y los custom hooks genéricos avanzados no se han realizado. Su práctica queda aplazada, no abandonada, para una futura revisión con más experiencia en React; no bloquea la progresión actual.

### Bloque 5 — useRef

Completado con 5 ejercicios: `FocusInput.tsx`, `RenderCounter.tsx`, `PreviousValue.tsx`, `TimerRef.tsx` y `UncontrolledInput.tsx`.

Se practicaron referencias tipadas al DOM, `.current`, focus, optional chaining, inputs no controlados, persistencia mutable entre renders, valores anteriores, IDs de intervalos y cleanup. Se revisaron el efecto posterior al render y React StrictMode en desarrollo, además de la diferencia entre datos visuales y datos internos persistentes.

Regla mental consolidada: si cambiar un valor debe actualizar la UI, utilizar `useState`; si debe conservarse entre renders pero cambiarlo no debe provocar render, utilizar `useRef`. La ref mantiene la misma referencia entre renders y `.current` es mutable; cambiarlo no provoca un render ni sustituye al estado cuando el valor forma parte de la interfaz.

`forwardRef`, `useImperativeHandle` y los patrones avanzados de refs quedan aplazados para más adelante. Los dos usos fundamentales están comprendidos y no hace falta alargar el bloque.

### Bloque 6 — useMemo y useCallback

Completado con 5 ejercicios: `FilteredNumbers.tsx`, `ExpensiveCalculation.tsx`, `CallbackExample.tsx`, `MemoizedList.tsx` y `SearchableUsers.tsx`.

Se practicaron valores derivados, cálculos costosos, dependencias correctas, estados independientes, constantes fuera del componente, referencias estables de arrays y funciones y su relación con `React.memo`. Se observó cuándo se ejecutaba un cálculo y se distinguió el render del componente del recálculo de un valor memoizado.

Reglas consolidadas: `useMemo` memoiza valores; `useCallback` memoiza referencias de funciones. Objetos, arrays y funciones se comparan por referencia, por lo que una referencia nueva puede invalidar la optimización de un hijo memoizado. Las dependencias de `useMemo` son los valores externos usados por el cálculo cuyo cambio puede modificar el resultado.

La memoización no evita por sí sola renders ni debe aplicarse por defecto. Primero escribir código correcto y claro; optimizar cuando exista una razón real o sea necesaria la estabilidad de referencias. Los conceptos principales están comprendidos y no hace falta alargar el bloque.

### Bloque 7 — useReducer

Completado con 4 ejercicios: `ReducerCounter.tsx`, `ReducerWithPayload.tsx`, `ReducerForm.tsx` y `ReducerList.tsx`.

Se practicaron reducer, estado inicial, `dispatch`, acciones con y sin payload, discriminated unions, switch exhaustivo, narrowing mediante `action.type` y actualizaciones inmutables con números, objetos y arrays. Se comprendió el flujo `dispatch(action)` → `reducer(state, action)` → nuevo estado → nuevo render, además de cuándo combinar un `useState` simple con un reducer para la lógica principal.

Regla consolidada: estado simple e independiente → normalmente `useState`; varias transiciones relacionadas o lógica de actualización más compleja → `useReducer` puede aportar claridad. Su ventaja es centralizar la lógica de transición, sin ser superior a `useState`.

El bloque se cierra intencionadamente con 4 ejercicios porque los conceptos principales están comprendidos y un quinto sería demasiado repetitivo. Redux, middleware, reducers globales, state machines y arquitecturas avanzadas no forman parte del alcance actual.

### Bloque 8 — Context API

PAUSADO después del Ejercicio 4; parcialmente completado con 4 ejercicios: Theme Context básico (`ThemeContext.ts`, `ThemeProvider.tsx`, `ThemeDisplay.tsx`), Context con estado (`theme` y `toggleTheme`), props drilling (`Parent` → `Middle` → `Child` y `UserContext.ts`) y Auth Context (`AuthContext.ts`, `AuthProvider.tsx`, `AuthStatus.tsx`).

Se practicaron `createContext`, `.Provider`, `useContext`, tipado con TypeScript, valores por defecto, compartir strings, objetos, estado y funciones, consumidores que se actualizan al cambiar el valor del Provider y eliminación de props innecesarias en componentes intermedios. También se corrigieron una dependencia circular y un Provider adicional innecesario.

Auth Context comparte `user: User | null`, `login(user: User)` y `logout()`. El Provider mantiene el estado real con `useState`, admite `children` mediante `ReactNode` y permite renderizado condicional en el consumidor. La estructura actual es App → AuthProvider → AuthStatus.

El alumno comprende que los consumidores deben estar dentro del Provider para recibir su valor; sin Provider por encima, `useContext` utiliza el valor por defecto. Props suelen bastar para componentes cercanos; Context puede aportar valor para descendientes profundos o múltiples consumidores.

Queda pendiente el Ejercicio 5 — `useAuth.ts`: encapsular `useContext(AuthContext)`, inicializar el contexto como `undefined` y detectar su consumo fuera de `AuthProvider` mediante un error claro. `useAuth`, Context con `undefined` y los custom hooks seguros para Context todavía no están implementados ni aprendidos. No introducir todavía Context + `useReducer`, múltiples contexts combinados, Providers complejos, optimizaciones avanzadas de Context ni librerías externas de estado global.

## Conceptos especialmente reforzados

- referencia de función frente a ejecución
- handlers controlados y separación de responsabilidades
- actualización inmutable del estado
- estado derivado frente a estado duplicado
- `keyof` y handlers genéricos
- lifecycle mental de un effect y su cleanup
- cancelación de peticiones y `AbortError`
- prevención de race conditions
- debounce
- polling seguro
- dependency arrays mínimos y correctos
- renderizado condicional con `&&` frente a ternarios anidados
- extracción de lógica reutilizable a custom hooks con parámetros y valores devueltos
- encapsulación de effects y cleanup; estado y setters devueltos en tuplas tipadas
- referencias al DOM y lectura de inputs no controlados
- `useState` para datos visuales frente a `useRef` para información interna persistente
- valores anteriores e IDs de timers conservados en refs; cleanup de recursos
- dependencias de cálculos memoizados frente a estados independientes
- memoización de valores frente a referencias de funciones
- igualdad por referencia y relación entre `React.memo`, `useMemo` y `useCallback`
- evitar optimización prematura; constantes fuera del componente cuando sea suficiente
- flujo de `dispatch`, reducer, siguiente estado y render
- acciones con payload, discriminated unions y narrowing mediante `action.type`
- transiciones inmutables en reducers con números, objetos y arrays
- elección y combinación de `useState` y `useReducer` según el estado
- separación entre Context, Provider y Consumer; contextos tipados con valores por defecto
- compartir estado y funciones mediante Context; actualización de consumidores
- props drilling y elección de Context frente a props normales
- Providers reutilizables con `children` y autenticación simple

## Punto de pausa y continuación

Bloque 8 — Context API: PAUSADO después del Ejercicio 4 — Auth Context. Tiene 4 ejercicios completados y no está terminado.

Al retomar React, continuar por el Ejercicio 5 — `useAuth.ts`, custom hook seguro para consumir Auth Context. La decisión sobre el siguiente foco de aprendizaje permanece abierta hasta una futura reevaluación.

## Laboratorio

Aplicación: [laboratorio-react](laboratorio-react/).

El ejercicio activo se importa desde `App.tsx`. No confundir la existencia de archivos de ejercicios con el estado del bloque: el progreso oficial se registra en este documento y en los archivos `BLOQUE_*_CONTEXT.md`.

## Relación con TypeScript

TypeScript mantiene los Bloques 1–6 completados y el Bloque 7 pausado tras siete ejercicios. React era la tecnología que se estaba practicando y queda pausado temporalmente en el Bloque 8; reutiliza los conceptos de TypeScript ya practicados, especialmente unions, generics, `keyof`, indexed access types y modelado de objetos. Se conservan los puntos de continuación de ambas tecnologías.

## Notas para el LLM

- No dar ni implementar una solución completa salvo que el usuario diga explícitamente `dame la respuesta`.
- Dar pistas progresivas y revisar los intentos antes de avanzar.
- Corregir primero el código del alumno antes de introducir conceptos nuevos; no adelantar código completo innecesariamente.
- Presentar nombre de archivo primero y enunciado después.
- Código inicial solo cuando sea útil y sin resolver el objetivo del ejercicio.
- Tras completar correctamente un ejercicio, dar primero una breve explicación conversacional de lo conseguido y de la idea clave; después proporcionar la documentación lista para copiar y pegar.
- Cada línea interior del comentario debe comenzar por ` * `, incluidas las líneas de separación; conservar los delimitadores `/**` y ` */`.
- Presentar la documentación en un bloque de código Markdown con botón de copiar que contenga únicamente el comentario JSDoc con Explicación, Time Complexity y Space Complexity. No incluir dentro del bloque texto introductorio ni conclusiones ajenas a la documentación.
- Incrementar la dificultad según el nivel demostrado y evitar repetir ejercicios que ya están dominados.
- No subir demasiado la dificultad de golpe; si un ejercicio resulta demasiado complejo, simplificarlo manteniendo el objetivo conceptual.
- No alargar un bloque si los conceptos principales ya están comprendidos.
- Priorizar React útil para trabajo real y entrevistas junior/intermediate.
- `useEffect` se considera suficientemente practicado de forma aislada; utilizarlo dentro de ejercicios futuros cuando sea necesario.
- Los custom hooks avanzados quedan aplazados, no abandonados; los patrones avanzados de refs también se retomarán cuando exista una necesidad real.
- No aplicar `useMemo` o `useCallback` por defecto; especialmente, memoizar una función no aporta automáticamente una mejora de rendimiento.
- Enseñar `useReducer` como una herramienta para estructurar transiciones relacionadas; para estado simple, `useState` suele ser suficiente.
- Enseñar Context para compartir información a través del árbol; usar props cuando sean suficientes y evitar Providers innecesarios. No combinarlo con `useReducer` hasta comprender su mecánica básica.
- Respetar la pausa de React y conservar el Ejercicio 5 — `useAuth.ts` como primer pendiente. No marcar como aprendidos el hook seguro, Context con `undefined` ni la detección de Provider ausente.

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
