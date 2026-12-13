# Bloque 5 — useRef

## Estado

Completado.

Ejercicios completados: 5.

## Objetivo

Comprender y practicar los dos usos fundamentales de `useRef` antes de pasar a hooks de optimización:

1. Acceder directamente a elementos del DOM.
2. Conservar valores entre renders sin provocar nuevos renders.

## Conceptos practicados

- `useRef`
- `RefObject`
- referencias al DOM
- tipado de referencias en TypeScript
- `.current`
- focus programático
- diferencias entre `useRef` y `useState`
- persistencia de valores entre renders
- modificar una ref sin provocar render
- almacenar valores anteriores
- refs con timers cuando aporten valor
- cuándo usar ref y cuándo usar state
- evitar usos innecesarios de refs
- optional chaining con `?.` y fallback con `??`
- inputs no controlados
- limpieza de timers al desmontar el componente
- comportamiento de React StrictMode en desarrollo

## Ejercicios completados

1. `FocusInput.tsx` — Primer contacto con `useRef`, referencias al DOM y `useRef<HTMLInputElement>(null)`. Conexión mediante `ref={...}`, acceso a `.current`, `focus()` y optional chaining con `?.`. Se distinguió el acceso directo al DOM del uso de estado.
2. `RenderCounter.tsx` — Conservar información entre renders mediante una ref y modificar `.current` sin provocar un nuevo render. Se compararon `useState` y `useRef`, se utilizó `useEffect` después del render y se revisó React StrictMode en desarrollo. Una ref puede actualizarse internamente aunque la UI no se actualice inmediatamente.
3. `PreviousValue.tsx` — Guardar el valor anterior de un estado combinando `useState`, `useRef` y `useEffect`. La ref se actualiza después del render, con dependencia `[count]`, por lo que durante el siguiente render todavía contiene el valor anterior. Patrón aprendido: estado actual en `useState`, valor anterior en `useRef`.
4. `TimerRef.tsx` — Guardar un ID de `setInterval` en una ref de tipo `ReturnType<typeof setInterval> | null`. Comprobar `intervalRef.current !== null` para impedir múltiples intervalos simultáneos, usar `clearInterval` y resetear la ref a `null`. Actualizar los segundos con `setSeconds((prev) => prev + 1)` y limpiar recursos al desmontar mediante cleanup en `useEffect`. Se distinguieron datos visuales de datos internos persistentes y se reflexionó sobre DRY: una pequeña duplicación puede ser preferible a una abstracción innecesaria.
5. `UncontrolledInput.tsx` — Input no controlado y lectura directa del valor del DOM mediante una ref a `HTMLInputElement`, con `inputRef.current?.value` y fallback `?? ""`. Se compararon inputs controlados y no controlados, usando estado únicamente para el valor que debe mostrarse en la interfaz.

## Conceptos consolidados

El alumno comprende los dos usos fundamentales de `useRef`:

### Referencias al DOM

- Enfocar inputs.
- Acceder a propiedades de elementos.
- Leer valores de inputs no controlados.

### Persistencia mutable entre renders

- Conservar valores anteriores.
- Guardar IDs de timers.
- Almacenar información que debe persistir sin provocar renders.

### Regla mental: ref o state

- Si cambiar un valor debe actualizar la UI → `useState`.
- Si necesitamos conservar un valor entre renders pero cambiarlo no debe provocar render → `useRef`.

`.current` es mutable y cambiarlo no provoca un render. `useRef` mantiene la misma referencia entre renders. No debe utilizarse como sustituto de `useState` cuando el valor forma parte de la interfaz.

## Práctica avanzada aplazada

`forwardRef`, `useImperativeHandle` y los patrones avanzados de refs no se han introducido. Quedan aplazados para más adelante, cuando exista una necesidad real.

## Resultado del bloque

Bloque completado con 5 ejercicios. Los usos fundamentales de `useRef` están comprendidos; no hace falta alargar el bloque con más ejercicios aislados antes de avanzar.

## Próximo paso

Tras completar este bloque, se completó el Bloque 6 — `useMemo` y `useCallback` con 5 ejercicios.

El siguiente paso actual es Bloque 8 — Context API, preparado; 0 ejercicios completados.

Primer ejercicio pendiente: Bloque 8 — Ejercicio 1 — `ThemeContextExample.tsx`.

Ruta activa: React → Bloque 8 → Context API → Ejercicio 1 — `ThemeContextExample.tsx`.

Contexto: [Bloque 8 — Context API](BLOQUE_8_CONTEXT_API_CONTEXT.md).

## Notas para el LLM

- No subir demasiado la dificultad de golpe; si un ejercicio resulta demasiado complejo, simplificarlo manteniendo el objetivo conceptual.
- No proporcionar la solución completa salvo que el usuario diga explícitamente `dame la respuesta`.
- Dar pistas progresivas y revisar cada intento.
- No adelantar código completo innecesariamente; corregir primero el código del alumno antes de introducir conceptos nuevos.
- Dar primero nombre de archivo y después enunciado.
- Incrementar dificultad gradualmente y evitar dedicar demasiados ejercicios a un concepto ya comprendido.
- Priorizar React útil para trabajo real y entrevistas junior/intermediate.
- No alargar el bloque si los conceptos principales ya están comprendidos; usar refs en ejercicios posteriores cuando aporten valor y evitar patrones avanzados sin una necesidad real.
- Los custom hooks avanzados quedan aplazados, no abandonados, y no bloquean este bloque.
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
