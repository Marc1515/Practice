# Bloque 8 — Context API

## Estado

PAUSADO después del Ejercicio 4. Bloque parcialmente completado e INCOMPLETO; no se considera terminado.

Ejercicios completados: 4.

Último ejercicio completado: Ejercicio 4 — Auth Context.

Primer ejercicio pendiente: Ejercicio 5 — `useAuth.ts`.

## Objetivo

Comprender cómo compartir información entre componentes sin pasar props manualmente por todos los niveles intermedios. Introducir Context API progresivamente, entendiendo primero el problema de props drilling y la mecánica de Context de forma aislada.

No comenzar combinando Context, `useReducer`, custom hooks y múltiples Providers.

## Conceptos practicados

- `createContext`
- Provider y valor del Provider
- `useContext`
- compartir valores entre componentes
- props drilling
- tipado del contexto con TypeScript
- contexto con valores simples
- contexto con estado
- contexto con funciones
- consumo fuera del Provider: uso del valor por defecto de `createContext`
- consumidores y actualización cuando cambia el valor del Provider
- Providers reutilizables mediante `children` y `ReactNode`
- Context con autenticación simple y `User | null`
- cuándo Context API es útil
- cuándo Context API NO es necesaria

Context no sustituye automáticamente a props, `useState`, `useReducer` ni librerías de estado global.

## Ejercicios completados

### Ejercicio 1 — Theme Context básico

Completado con `ThemeContext.ts`, `ThemeProvider.tsx` y `ThemeDisplay.tsx`.

Se practicaron `createContext`, tipado del contexto con TypeScript, el tipo `"light" | "dark"`, Provider, `.Provider`, `useContext`, valor por defecto y consumidor del contexto.

Se eligieron nombres explícitos para separar responsabilidades:

- `ThemeContext.ts` define el contexto.
- `ThemeProvider.tsx` proporciona el contexto.
- `ThemeDisplay.tsx` consume el contexto.

También se detectó y corrigió una dependencia circular entre archivos.

### Ejercicio 2 — Context con estado

Completado ampliando el Theme Context para compartir `theme` y `toggleTheme`.

Se practicaron un objeto como valor del contexto, la interface `ThemeContextValue`, `useState` dentro del Provider, compartir estado y funciones, destructuring del contexto y cambio entre `"light"` y `"dark"`. Los consumidores vuelven a renderizar cuando cambia el valor del contexto.

Flujo aprendido:

`ThemeProvider` mantiene estado → Provider comparte `{ theme, toggleTheme }` → consumidor usa `useContext` → ejecuta `toggleTheme` → cambia el estado del Provider → cambia el valor del Context → consumidor vuelve a renderizar.

Se detectó y eliminó un Provider adicional e innecesario en `App.tsx`. La estructura correcta de este ejercicio quedó:

App → ThemeProvider → ThemeContext.Provider → ThemeDisplay.

Regla aprendida: un consumidor debe encontrarse dentro del árbol del Provider correspondiente para recibir su valor. Si no existe Provider por encima, `useContext` utiliza el valor por defecto de `createContext`.

### Ejercicio 3 — Props drilling

Completado con `Parent.tsx`, `Middle.tsx`, `Child.tsx` y `UserContext.ts`.

Primero se utilizó la estructura Parent → Middle → Child pasando `userName` mediante props. `Middle` no utilizaba el dato: solo lo transportaba hasta `Child`. Esto permitió comprender props drilling.

Después se creó `UserContext.ts` para compartir `userName`. La estructura final quedó:

Parent → UserContext.Provider → Middle → Child.

`Middle` dejó de recibir props y `Child` pasó a consumir directamente `useContext(UserContext)`.

Se practicaron Provider en un componente superior, consumo desde un descendiente profundo, eliminación de props innecesarias en componentes intermedios y cuándo Context aporta valor frente a props normales.

- Dato usado por componentes cercanos → props suelen ser suficientes.
- Dato necesario por componentes profundos o múltiples consumidores → Context puede resultar útil.

### Ejercicio 4 — Auth Context

Completado con `AuthContext.ts`, `AuthProvider.tsx` y `AuthStatus.tsx`.

Se creó un contexto de autenticación simplificado. `User` define `name` y `email`; `AuthContextValue` comparte `user: User | null`, `login(user: User)` y `logout()`.

`AuthProvider` mantiene el estado real con `const [user, setUser] = useState<User | null>(null);` y comparte `{ user, login, logout }` mediante `AuthContext.Provider`.

Se practicaron datos estructurados, estado y funciones en Context, `User | null`, tipado de funciones del contexto, pasar objetos mediante acciones, `login`, `logout` y un Provider reutilizable mediante `children` y `ReactNode`.

`AuthStatus` consume `user`, `login` y `logout` mediante `useContext(AuthContext)` y muestra interfaces diferentes según exista o no usuario. La estructura actual en `App.tsx` quedó:

App → AuthProvider → AuthStatus.

Se comprendió que el consumidor debe estar dentro de `AuthProvider` para recibir el estado real compartido.

## Primer ejercicio pendiente

Bloque 8 — Ejercicio 5 — `useAuth.ts`.

Objetivo previsto al retomar: crear el custom hook `useAuth()` para encapsular `useContext(AuthContext)` y permitir el consumo mediante `const { user, login, logout } = useAuth();`.

También queda pendiente cambiar la inicialización actual `createContext<AuthContextValue>({...valores por defecto...})` por `createContext<AuthContextValue | undefined>(undefined)`. El hook deberá comprobar `context === undefined` y lanzar un error claro si se utiliza fuera de `AuthProvider`.

Este ejercicio solo se había empezado conceptualmente; NO se ha implementado. `useAuth`, Context con `undefined`, la detección segura de Provider ausente y los custom hooks seguros para Context siguen pendientes y no deben marcarse como aprendidos ni completados.

React queda pausado temporalmente. Punto exacto para retomar: Context API → custom hook seguro `useAuth`.

Ruta de continuación: React → Bloque 8 → Context API → Ejercicio 5 → `useAuth.ts`.

## Estado conceptual actual

El alumno comprende `createContext`, Provider, `useContext`, valores por defecto, consumidores, contextos tipados con TypeScript, compartir strings, objetos, estado y funciones, props drilling, Providers reutilizables mediante `children` y autenticación simple. Comprende que cambiar el valor del Provider actualiza consumidores y que el consumidor debe estar dentro del Provider para recibir ese valor.

Quedan pendientes el custom hook para consumir Context, Context inicializado como `undefined`, la detección segura de Provider ausente y patrones más robustos de Context.

No introducir todavía Context + `useReducer`, múltiples contexts combinados, Providers complejos, optimizaciones avanzadas de Context ni librerías externas de estado global.

## Filosofía del bloque

Context API se enseña principalmente como solución al problema de compartir información a través de varios niveles del árbol de componentes. El alumno debe comprender primero props drilling, sin presentar Context como solución automática para cualquier estado compartido.

- Dato usado por un hijo cercano → props suelen ser suficientes.
- Dato necesario por muchos componentes o componentes profundos → Context puede tener sentido.

Evitar Providers innecesarios. Context permite compartir información; la gestión del estado puede seguir utilizando `useState` o, cuando exista una necesidad real y Context por sí solo ya esté comprendido, `useReducer`.

La mecánica básica de Context ya se ha practicado. Al retomar, avanzar gradualmente hacia `useAuth` y la detección segura de Provider ausente, sin combinar todavía Context con `useReducer` ni introducir múltiples contexts o Providers complejos.

## Criterios de progresión

Antes de aumentar dificultad, comprobar que el alumno entiende:

- qué problema de props drilling se está resolviendo;
- el papel de `createContext`, Provider, su valor y `useContext`;
- cómo un hijo consume el valor proporcionado y cómo tiparlo;
- cómo compartir estado y funciones sin confundir Context con la herramienta que actualiza el estado;
- por qué los consumidores renderizan cuando cambia el valor del contexto;
- qué ocurre al consumir fuera del Provider; la detección explícita mediante un hook seguro sigue pendiente del Ejercicio 5;
- cuándo props son suficientes y cuándo Context aporta claridad.

React está pausado después del Ejercicio 4; estos criterios no implican que el bloque esté terminado. La decisión sobre el siguiente foco queda abierta hasta reevaluar el aprendizaje. Al retomar React se continuará desde el Ejercicio 5 — `useAuth.ts`; no se prepara todavía documentación de bloques futuros adicionales.

## Notas para el LLM

- No proporcionar la solución completa salvo que el usuario diga explícitamente `dame la respuesta`.
- Dar pistas progresivas y revisar cada intento.
- No adelantar código completo innecesariamente; corregir primero el código del alumno antes de introducir conceptos nuevos.
- Dar primero nombre de archivo y después enunciado.
- Incrementar dificultad gradualmente, sin subirla demasiado de golpe.
- Si un ejercicio resulta demasiado complejo, simplificarlo manteniendo el objetivo conceptual.
- Priorizar React útil para entrevistas junior/intermediate y trabajo real.
- No alargar el bloque si los conceptos principales ya están comprendidos.
- Respetar la pausa de React después del Ejercicio 4. Al retomar, continuar por el Ejercicio 5 — `useAuth.ts`; no implementarlo como parte de esta actualización documental.
- Entender primero Context de forma aislada y el problema de props drilling; evitar Providers innecesarios y no presentarlo como reemplazo automático de props o de la gestión de estado.
- No combinar todavía Context con `useReducer`, múltiples contexts, Providers complejos u optimizaciones avanzadas ni introducir librerías externas de estado global. El hook de consumo seguro es el siguiente ejercicio pendiente y no está aprendido ni implementado.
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
