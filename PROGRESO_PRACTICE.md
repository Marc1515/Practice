# Programming Practice — Progreso general

## Tecnologías

### JavaScript

Estado: consultar el estado real en [Javascript/PROGRESO_JAVASCRIPT.md](Javascript/PROGRESO_JAVASCRIPT.md).

Documentación de bloques: `Javascript/BLOQUE_*_CONTEXT.md`.

Se conserva el nombre real de la carpeta: `Javascript`.

### TypeScript

Bloque actual: 7 — TypeScript asíncrono y APIs (PAUSADO).

Último ejercicio completado: Bloque 7 — Ejercicio 7 — fetchUsers / getUserEmails (`TypeScript/07-typescript-asincrono-y-apis/07-fetch-and-validate-users.ts`).

Estado: Bloques 1, 2, 3, 4, 5 y 6 completados. Bloque 7 pausado tras 7 ejercicios de su fase introductoria; parte avanzada pendiente. Bloque 8 no iniciado.

Consultar: [TypeScript/PROGRESO_TYPESCRIPT.md](TypeScript/PROGRESO_TYPESCRIPT.md).

Documentación de bloques: `TypeScript/BLOQUE_*_CONTEXT.md`.

### React

Tecnología que se estaba practicando; React queda pausado temporalmente.

Bloques 1, 2, 3, 4, 5, 6 y 7 completados.

Ejercicios completados: 53.

- Bloque 1 — Componentes, props y renderizado: 5 ejercicios.
- Bloque 2 — Estado local y formularios controlados: 11 ejercicios.
- Bloque 3 — Effects y ciclo de vida: 16 ejercicios.
- Bloque 4 — Custom Hooks: 3 ejercicios; bloque corto y deliberado, con práctica avanzada aplazada.
- Bloque 5 — useRef: 5 ejercicios.
- Bloque 6 — useMemo y useCallback: 5 ejercicios.
- Bloque 7 — useReducer: 4 ejercicios; cierre intencionado porque un quinto sería repetitivo.
- Bloque 8 — Context API: 4 ejercicios completados; PAUSADO después del Ejercicio 4. Parcialmente completado, no terminado.

Bloque actual: 8 — Context API, PAUSADO / INCOMPLETO; 4 ejercicios completados.

Último ejercicio completado: Bloque 8 — Ejercicio 4 — Auth Context.

Primer ejercicio pendiente: Bloque 8 — Ejercicio 5 — `useAuth.ts`, custom hook seguro para consumir Auth Context. No se ha implementado.

Consultar: [React/PROGRESO_REACT.md](React/PROGRESO_REACT.md).

### LeetCode — foco actual (13-12-2026)

**Foco activo: preparación de entrevistas con algoritmos en JavaScript y TypeScript.** 32 problemas completados tras revisión en conversación (27 Easy y 5 Medium); los 64 archivos de solución están presentes en GitHub. No equivale a una ejecución exhaustiva ni a una aceptación verificada por LeetCode.

Patrones trabajados: Hash Map, Set, Stack, Two Pointers, Binary Search, Sliding Window de tamaño fijo y variable, Linked Lists, recorrido inverso y vertical de strings, búsqueda de substrings, recursión, memoización y Bottom-Up.

Último ejercicio: #904 Fruit Into Baskets (JS y TS). La versión TS utiliza Map<number, number>, const, ?? 0 y non-null assertion en la frecuencia saliente, garantizada por la invariante de la ventana.

**Siguiente: ejercicio 33 — #1456 Maximum Number of Vowels in a Substring of Given Length (Medium), primer intento en JavaScript pendiente.** Consolidar Sliding Window de tamaño fijo; después continuar con TypeScript.

**Recursividad: repaso futuro, no consolidada.** Mantener la pausa. Reforzar Call Stack, variables locales, orden de ejecución y propagación de retornos, distinguiendo argumento de valor devuelto. Aplazar árboles recursivos; la variante Bottom-Up TS de #070 sigue pendiente como práctica opcional.

Registro detallado: [Leetcode/README.md](Leetcode/README.md).

### Testing

Itinerario pausado mientras se priorizan algoritmos. Existen 9 pares de archivos de implementación y tests de fundamentos con Vitest; el último registrado es 09 — validatePassword. Consultar [Testing/PROGRESO_TESTING.md](Testing/PROGRESO_TESTING.md). No se ha ejecutado la suite en esta revisión documental.

### Codewars — estado

Se resolvió *Simple Pig Latin* (5 kyu) en conversación con versiones `for` y `map()`, pero **el listado inicial del repositorio contiene su README, pero no archivos de solución**. Consultar [Codewars/README.md](Codewars/README.md).

## Ruta de continuación

Foco actual: LeetCode → ejercicio 33 (#1456), Fixed-Size Sliding Window, primer intento JavaScript pendiente. Continuar con ejercicios de consolidación y repaso sin pistas de patrones ya trabajados. No iniciar automáticamente nuevos bloques de otras tecnologías.

React continúa pausado: cuando se retome, Bloque 8 → Context API → Ejercicio 5 → `useAuth.ts`. No cambiar el estado de sus bloques ya documentados.

Contexto del bloque: [React/BLOQUE_8_CONTEXT_API_CONTEXT.md](React/BLOQUE_8_CONTEXT_API_CONTEXT.md).

Planificación orientativa: [ROADMAP_FULLSTACK.md](ROADMAP_FULLSTACK.md).

React se practicó tras pausar TypeScript y permanece pausado. JavaScript y TypeScript conservan sus puntos de retorno y no deben considerarse reiniciados.

## Hitos recientes

- LeetCode: 32 problemas (27 Easy, 5 Medium), JS y TS. Último #904; siguiente #1456. Mayor autonomía al construir ventanas variables y combinar estructuras de datos; reforzar el orden de las operaciones, el ámbito de las condiciones, los límites y la simulación de casos pequeños. Recursividad pendiente de consolidación.

- React Bloque 1 completado: componentes, props, composición, listas y callbacks.
- React Bloque 2 completado: estado local, formularios controlados, inmutabilidad, handlers genéricos y estado derivado.
- React Bloque 3 completado: effects, cleanup, timers, listeners, fetch, AbortController, debounce, polling, localStorage y race conditions.
- React Bloque 4 completado con 3 ejercicios: custom hooks con parámetros, valores devueltos, effects, cleanup, estado y setters.
- React Bloque 5 completado con 5 ejercicios: referencias al DOM, focus, valores anteriores, timers con cleanup e inputs no controlados.
- React Bloque 6 completado con 5 ejercicios: memoización de valores y funciones, dependencias, comparación por referencia y relación con `React.memo`.
- React Bloque 7 completado con 4 ejercicios: acciones con y sin payload, discriminated unions y transiciones inmutables con números, objetos y arrays.
- React Bloque 8 parcialmente completado con 4 ejercicios: Theme Context básico, Context con estado, props drilling y Auth Context. PAUSADO después de Auth Context; total React: 53 ejercicios completados.
- `useReducer` centraliza transiciones relacionadas y puede combinarse con `useState` para datos simples e independientes; no se considera superior a `useState`.
- Regla consolidada: `useState` cuando cambiar un valor debe actualizar la UI; `useRef` cuando debe persistir entre renders sin provocar uno nuevo al modificarlo.
- `useEffect` se considera suficientemente practicado de forma aislada para el nivel actual.
- Los custom hooks avanzados quedan aplazados, no abandonados, para una futura revisión con más experiencia práctica; no bloquean la progresión actual.
- Los patrones avanzados de refs quedan aplazados para más adelante.
- La memoización no debe utilizarse por defecto: primero escribir código correcto y claro, y optimizar cuando exista una razón real o sea necesaria la estabilidad de referencias.
- Continuación pendiente al retomar React: Bloque 8 — Ejercicio 5 — `useAuth.ts`. El hook seguro, Context con `undefined` y la detección de Provider ausente todavía no están implementados ni aprendidos.

## Repositorio y continuidad

La fuente de referencia actual es el repositorio GitHub `Marc1515/Practice` (rama `main`), no los ZIP históricos. Leer primero este documento y después el progreso del bloque activo. Las actualizaciones documentales se realizan en GitHub; antes de continuar localmente, sincronizar los cambios con Git. Mantener el código de las soluciones intacto salvo petición específica. El repositorio es público: evitar credenciales, datos personales o información de procesos de selección en la documentación.

## Jerarquía de documentación

Cuando un LLM necesite conocer el progreso debe consultar en este orden:

1. `PROGRESO_PRACTICE.md`.
2. Para algoritmos, `Leetcode/README.md` (o `Codewars/README.md`); para tecnologías, `PROGRESO_<TECNOLOGIA>.md` dentro de su carpeta.
3. `BLOQUE_X_*_CONTEXT.md` dentro de esa misma carpeta.
4. Solo revisar ejercicios individuales cuando sea realmente necesario.

La ruta de continuación prioriza ahora LeetCode y conserva el punto exacto para retomar React. JavaScript, TypeScript y Testing conservan sus puntos de retorno específicos.

## Reglas generales de práctica

- No dar la respuesta completa de un ejercicio salvo que el usuario diga explícitamente `dame la respuesta`.
- Cuando la solución tenga errores, dar pistas progresivas.
- Corregir primero el código del alumno antes de introducir conceptos nuevos; no adelantar código completo innecesariamente.
- Cuando el ejercicio sea correcto, dar primero una breve explicación conversacional de lo conseguido y de la idea clave; después proporcionar la documentación lista para copiar y pegar.
- Cada línea interior del comentario debe comenzar por ` * `, incluidas las líneas de separación; conservar los delimitadores `/**` y ` */`.
- Presentar la documentación en un bloque copiable que contenga únicamente el comentario JSDoc con Explanation, Time Complexity y Space Complexity, íntegramente en inglés. No incluir dentro del bloque texto introductorio ni conclusiones ajenas a la documentación.
- Dar primero el nombre sugerido del archivo y después el enunciado del ejercicio.
- Incrementar progresivamente la dificultad.
- No subir demasiado la dificultad de golpe; si un ejercicio resulta demasiado complejo, simplificarlo manteniendo el objetivo conceptual.
- Priorizar conocimientos relevantes para trabajo real, nivel junior/intermedio y entrevistas; en el foco actual, practicar patrones algorítmicos en JavaScript y TypeScript. Retomar React desde su punto pausado cuando se decida.
- Evitar repetir ejercicios ya dominados salvo que sirvan para introducir o integrar un concepto nuevo.
- No alargar un bloque si los conceptos principales ya están comprendidos.
- Mantener actualizados los archivos de progreso cuando se complete o se pause un bloque.
- Los custom hooks avanzados quedan aplazados, no abandonados, y no bloquean la progresión actual.
- En React, enseñar `useMemo` y `useCallback` como herramientas de optimización opcionales: escribir primero código claro y correcto y después identificar problemas observables de cálculos o renders innecesarios.
- Enseñar `useReducer` como alternativa para estructurar transiciones relacionadas, no como una opción mejor que `useState` en todos los casos.
- Context API no sustituye automáticamente a props ni a las herramientas de gestión de estado; evitar Providers innecesarios y comprender Context antes de combinarlo con reducers o custom hooks.

```text
/**
 * Explanation:
 * ...
 * 
 * Time Complexity:
 * ...
 * 
 * Space Complexity:
 * ...
 */
```
