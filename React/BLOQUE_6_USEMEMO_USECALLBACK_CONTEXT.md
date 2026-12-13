# Bloque 6 — useMemo y useCallback

## Estado

Completado.

Ejercicios completados: 5.

## Objetivo

Comprender qué problemas resuelven `useMemo` y `useCallback`, cuándo aportan valor, cuándo son innecesarios y cuándo pueden empeorar la legibilidad del código. Aprender optimización de forma práctica, sin aplicar memoización prematuramente ni utilizar estos hooks constantemente.

## Conceptos practicados

### useMemo

- memoización de valores calculados
- evitar recalcular operaciones costosas innecesariamente
- array de dependencias correcto
- diferencia entre calcular normalmente durante el render y utilizar `useMemo`
- `useMemo` como optimización, no como garantía semántica
- cuándo NO utilizar `useMemo`

### useCallback

- memoización de funciones
- identidad y referencia de funciones entre renders
- por qué una función declarada dentro de un componente se crea nuevamente en cada render
- relación entre `useCallback` y componentes memoizados
- arrays de dependencias correctos
- funciones estables entre renders mientras no cambien sus dependencias
- cuándo NO utilizar `useCallback`

### Conceptos relacionados

Se introdujeron progresivamente:

- `React.memo`
- igualdad por referencia
- renders de componentes hijos
- optimización prematura
- dependencias correctas

Se mantuvo el bloque práctico, sin convertirlo en teoría avanzada de performance.

## Ejercicios completados

1. `FilteredNumbers.tsx` — Primer contacto con `useMemo`, variables derivadas y cálculo de una lista filtrada. Se practicaron dependencias, mover valores constantes fuera del componente y evitar recalcular cuando cambia un estado independiente. Se distinguió renderizar el componente de recalcular el valor memoizado y se entendió `useMemo` como optimización.
2. `ExpensiveCalculation.tsx` — Memoizar el resultado de una función, separar estados relacionados y no relacionados y comprobar con `console.log` cuándo se ejecuta el cálculo. Se detectó una dependencia incorrecta: cambiar `count` no debe recalcular un valor que solo depende de `number`. `useMemo` reutiliza el resultado mientras sus dependencias no cambian, pero no evita que el componente renderice. Regla aprendida: las dependencias son los valores externos usados por el cálculo cuyo cambio puede modificar el resultado.
3. `CallbackExample.tsx` — Primer contacto con `useCallback`, funciones como props, funciones creadas de nuevo en cada render y comparación por referencia. Se practicaron `React.memo`, las dependencias de `useCallback` y por qué una función prop con una referencia nueva puede invalidar la optimización del hijo memoizado. `useMemo` memoiza valores y `useCallback` memoiza referencias de funciones; `useCallback` por sí solo no evita renders y es especialmente útil al pasar una función a un componente memoizado.
4. `MemoizedList.tsx` — Arrays comparados por referencia: un array declarado dentro del componente se crea nuevamente en cada render y `React.memo` detecta una referencia nueva aunque el contenido sea igual. Se mantuvo una referencia estable con `useMemo` y un array de dependencias vacío cuando el valor no depende de estado o props. También se revisó cuándo es mejor declarar una constante fuera del componente. Regla aprendida: objetos, arrays y funciones se comparan por referencia.
5. `SearchableUsers.tsx` — Estado `search`, lista filtrada con `filter` e `includes`, búsqueda case-insensitive con `toLowerCase` y variable derivada memoizada con `[search]`. Un estado `count` independiente permite provocar renders sin recalcular el filtro. Se decidió cuándo `useMemo` aporta valor y cuándo sería innecesario.

## Conceptos consolidados

### useMemo

- Memoiza un valor calculado y recalcula cuando cambian sus dependencias.
- Puede ayudar con cálculos costosos y mantener estable la referencia de objetos o arrays.
- No evita directamente renders del componente: el componente puede renderizar aunque el cálculo memoizado no vuelva a ejecutarse.
- Es una optimización, no una garantía semántica.

### useCallback

- Memoiza una referencia de función; la referencia devuelta se actualiza cuando cambian sus dependencias.
- Suele tener sentido al pasar callbacks a hijos memoizados.
- Por sí solo no evita renders ni aporta automáticamente una mejora de rendimiento.

### React.memo y referencias

- `React.memo` puede evitar renders del hijo cuando sus props mantienen igualdad suficiente.
- Objetos, arrays y funciones con referencias nuevas pueden invalidar esa optimización, aunque su contenido parezca igual.
- Una constante fuera del componente puede ser suficiente cuando el valor no depende de estado ni props.

### Regla práctica

- No utilizar `useMemo`, `useCallback` o `React.memo` por defecto.
- Primero escribir código correcto y claro.
- Optimizar cuando exista una razón real o cuando la estabilidad de referencias sea necesaria.

## Filosofía del bloque

`useMemo` y `useCallback` son herramientas de optimización. No deben enseñarse como algo que deba utilizarse por defecto. Primero se escribe código React claro y correcto; después se identifica si existe un problema real de renders o cálculos innecesarios.

Evitar ejercicios donde se utilice memoización sin una razón observable. En los primeros ejemplos, observar el recálculo o la identidad de la función sirve para comprender el mecanismo, sin afirmar que una operación barata o una función estable necesita optimización.

Memoizar una función con `useCallback` no aporta automáticamente una mejora de rendimiento ni impide por sí solo el render de un hijo. Debe existir un consumidor para el que la estabilidad de esa referencia aporte valor, como un componente memoizado cuyas demás props también permitan evitar renders innecesarios.

Las dependencias deben reflejar los valores utilizados; no omitirlas para forzar estabilidad. El código debe seguir siendo correcto aunque no se conserve un valor memoizado: `useMemo` es una optimización, no una garantía semántica. El coste y la complejidad de memoizar pueden no compensar para cálculos baratos o callbacks sin un uso que aproveche su identidad estable.

## Resultado del bloque

Bloque completado con 5 ejercicios. El alumno comprende:

- qué valor guarda `useMemo` y qué referencia guarda `useCallback`;
- qué dependencias hacen necesario recalcular o crear una nueva referencia;
- qué trabajo innecesario evita cada ejemplo y cómo observarlo;
- la relación entre `React.memo`, props e igualdad por referencia;
- por qué `useCallback` aislado no garantiza una mejora de rendimiento;
- cuándo el cálculo directo o una función normal son más claros y suficientes.

No hace falta alargar el bloque con más ejercicios aislados de memoización.

## Próximo paso

Después de cerrar este bloque se completó el Bloque 7 — `useReducer` con 4 ejercicios.

El siguiente paso actual es Bloque 8 — Context API, preparado; 0 ejercicios completados.

Primer ejercicio pendiente: Bloque 8 — Ejercicio 1 — `ThemeContextExample.tsx`.

Ruta activa: React → Bloque 8 → Context API → Ejercicio 1 — `ThemeContextExample.tsx`.

Contexto: [Bloque 8 — Context API](BLOQUE_8_CONTEXT_API_CONTEXT.md).

Después de Context API se reevaluará la continuación según el progreso demostrado.

## Notas para el LLM

- No proporcionar la solución completa salvo que el usuario diga explícitamente `dame la respuesta`.
- Dar pistas progresivas y revisar cada intento.
- No adelantar código completo innecesariamente; corregir primero el código del alumno antes de introducir conceptos nuevos.
- Dar primero nombre de archivo y después enunciado.
- Incrementar dificultad gradualmente y no alargar el bloque si los conceptos principales ya están comprendidos.
- No subir demasiado la dificultad de golpe; si un ejercicio resulta demasiado complejo, simplificarlo manteniendo el objetivo conceptual.
- Priorizar React útil para entrevistas junior/intermediate y trabajo real.
- La memoización está suficientemente practicada para avanzar; integrarla cuando aporte valor en ejercicios posteriores.
- Enseñar `useMemo` y `useCallback` como optimizaciones opcionales; pedir una razón observable para utilizarlos y reforzar cuándo evitarlos.
- Introducir `React.memo` de forma progresiva, sin teoría avanzada de performance ni optimización prematura.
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
