# Bloque 3 — Effects y ciclo de vida

## Estado

Completado.

Ejercicios completados: 16/16.

## Objetivo

Comprender `useEffect` como mecanismo para sincronizar un componente con sistemas externos y efectos secundarios, incluyendo timers, listeners, almacenamiento, peticiones HTTP, cleanup, cancelación y prevención de race conditions.

## Conceptos practicados

- `useEffect` sin dependency array
- `useEffect(..., [])`
- `useEffect(..., [dependency])`
- varias dependencias
- cuándo una dependencia es realmente necesaria
- cleanup
- orden cleanup → nuevo effect cuando cambia una dependencia
- desmontaje del componente
- React Strict Mode en desarrollo
- `setInterval` / `clearInterval`
- `setTimeout` / `clearTimeout`
- event listeners y necesidad de conservar la misma referencia de función
- `fetch`
- `async/await` dentro de efectos
- `try/catch/finally`
- estados `loading` y `error`
- `AbortController`
- `controller.signal`
- `controller.abort()`
- detección de `AbortError`
- race conditions entre peticiones
- debounce
- polling con `setInterval`
- polling seguro con `setTimeout` recursivo
- `localStorage`
- autosave con debounce
- renderizado condicional con `&&`
- estado derivado

## Ejercicios completados

1. `DocumentTitle.tsx` — Sincronizar `document.title` con estado usando una dependencia.
2. `RenderTracker.tsx` — Comparar efecto sin dependencias, con `[]` y con `[count]`; observar Strict Mode.
3. `TimerTracker.tsx` — Intervalo con actualización funcional y cleanup.
4. `WindowWidthTracker.tsx` — Listener `resize`, misma referencia para add/remove y cleanup.
5. `UserLoader.tsx` — Fetch inicial al montar y estado de carga.
6. `UserLoaderWithError.tsx` — `try/catch/finally`, `response.ok` y manejo de errores.
7. `UserSelector.tsx` — Repetir fetch cuando cambia `userId`.
8. `DelayedUserSearch.tsx` — Retrasar una petición con `setTimeout` y cancelar el timeout anterior.
9. `AbortableUserSearch.tsx` — Cancelar peticiones activas con `AbortController`, distinguir `AbortError` y evitar que una petición antigua cambie `loading`.
10. `PersistentTheme.tsx` — Leer y escribir `localStorage` mediante efectos separados.
11. `DebouncedUserSearch.tsx` — Debounce real con input controlado, fetch, timeout, abort y cleanup.
12. `AutoSaveNotes.tsx` — Autosave con debounce y estados `idle`, `saving` y `saved`.
13. `AutoRefreshUser.tsx` — Polling básico con `setInterval` y cleanup.
14. `SafePollingUser.tsx` — Polling seguro con `setTimeout` programado después de finalizar la petición anterior, evitando solapamientos.
15. `FilteredUserSearch.tsx` — Dependency array correcto; distinguir estado que afecta al efecto de estado que solo afecta al render; render con `&&`.
16. `UserSearchDashboard.tsx` — Integración final de controlled input, debounce, fetch, abort, cleanup, loading, error, `&&` y estado derivado.

## Conceptos consolidados

### Dependency arrays

- Sin array: efecto después de cada render.
- `[]`: configuración ligada al montaje del componente.
- `[value]`: ejecutar al montar y cuando cambia `value`.
- No añadir un estado como dependencia solo porque exista en el componente; debe afectar realmente al comportamiento del efecto.

### Cleanup

El alumno comprende que React almacena la función devuelta por el efecto y la ejecuta:

- al desmontar el componente;
- antes de volver a ejecutar el efecto cuando cambian sus dependencias.

También comprende la diferencia entre pasar una función y ejecutarla, por ejemplo `controller.abort` frente a `controller.abort()`.

### Async y fetch

Una función `async` no necesita vivir siempre dentro de `useEffect`. Puede utilizarse en handlers u otros contextos. Cuando una función async pertenece únicamente a un efecto y necesita acceder a recursos locales como un `AbortController`, definirla dentro del efecto resulta práctico.

No se debe usar normalmente `useEffect(async () => ...)`, ya que una función `async` devuelve una Promise y el callback de `useEffect` debe devolver `void` o una función de cleanup.

### AbortController y race conditions

El alumno puede:

- crear un controller por ejecución del efecto;
- pasar `controller.signal` a `fetch`;
- abortar la petición anterior en cleanup;
- ignorar `AbortError`;
- impedir que una petición abortada altere el estado de una petición más nueva usando `controller.signal.aborted`.

### Debounce

Comprende el patrón:

input cambia → crear timeout → nuevo cambio → cleanup cancela timeout → solo el último valor termina ejecutando la operación.

### Polling

Comprende la diferencia entre:

- `setInterval`: ejecuta por tiempo y puede solapar peticiones si una tarda demasiado;
- `setTimeout` recursivo: programa la siguiente petición después de terminar la anterior y evita solapamientos.

### Renderizado condicional

Se reforzó el uso de `&&` cuando solo se quiere renderizar algo si se cumple una condición, reservando el ternario para dos alternativas reales.

También se revisó que valores como `null`, `undefined` y `false` no renderizan contenido, mientras que valores numéricos como `0` requieren cuidado con `&&`.

## Dificultades detectadas

Los puntos que necesitaron más refuerzo fueron:

- entender cuándo se ejecuta realmente un cleanup;
- distinguir referencia de función de ejecución;
- separar responsabilidades entre handlers y efectos;
- evitar bucles provocados por un efecto que modifica su propia dependencia;
- distinguir `AbortError` de errores reales;
- comprender que `finally` se ejecuta incluso tras un `return` en `catch`;
- evitar que una petición antigua cambie `loading`;
- decidir qué valores deben entrar realmente en el dependency array;
- separar polling con intervalos de polling request-aware.

Los ejercicios finales muestran que estos conceptos ya pueden combinarse correctamente sin necesidad de continuar repitiendo `useEffect` de forma aislada.

## Resultado del bloque

Bloque completado. `useEffect` está suficientemente practicado para el nivel actual. Los efectos seguirán apareciendo dentro de ejercicios posteriores, pero no se necesita otro bloque de repetición específica antes de avanzar.

## Próximo paso

Bloque 4 — Custom Hooks.

El objetivo será extraer lógica repetida de componentes y efectos a hooks reutilizables, manteniendo contratos tipados y responsabilidades claras.

## Notas para el LLM

- No subir demasiado la dificultad de golpe; si un ejercicio resulta demasiado complejo, simplificarlo manteniendo el objetivo conceptual.
- Aplicar las [reglas generales de práctica actuales](../PROGRESO_PRACTICE.md#reglas-generales-de-práctica): no adelantar código completo innecesariamente, corregir primero el intento del alumno antes de introducir conceptos nuevos, incrementar dificultad gradualmente, priorizar React útil para entrevistas junior/intermediate y trabajo real y no alargar bloques ya comprendidos.
- No dar una solución completa salvo que el usuario diga explícitamente `dame la respuesta`.
- Presentar primero el nombre sugerido del archivo y después el enunciado.
- Dar pistas progresivas y revisar cada intento.
- Cuando el ejercicio sea correcto, dar primero una breve explicación conversacional de lo conseguido y de la idea clave; después proporcionar la documentación lista para copiar y pegar.
- Presentar la documentación en un bloque de código Markdown con botón de copiar que contenga únicamente el comentario JSDoc con Explicación, Time Complexity y Space Complexity, sin texto introductorio ni conclusiones ajenas dentro del bloque. Cada línea interior debe comenzar por ` * `, incluidas las líneas de separación; conservar los delimitadores `/**` y ` */`.
- No insistir en más ejercicios aislados de `useEffect`; usarlo de forma integrada cuando sea necesario.
- Seguir señalando efectos innecesarios y dependencias redundantes.
