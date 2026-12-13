# Roadmap Full Stack

## Objetivo

Consolidar JavaScript y TypeScript mediante aplicaciones reales, profundizar en React y su ecosistema, ampliar backend y preparar entrevistas técnicas Full Stack.

La ruta es orientativa y puede modificarse según el progreso demostrado y las necesidades de entrevistas. Las fases futuras no implican que sus carpetas, proyectos o dependencias ya existan.

## Estado actual

**Foco de práctica activo (13-12-2026): algoritmos de entrevistas mediante LeetCode, en JavaScript y TypeScript.** 32 problemas completados (27 Easy y 5 Medium), con 64 archivos de solución presentes en GitHub. Último: #904 Fruit Into Baskets. Siguiente: #1456 Maximum Number of Vowels in a Substring of Given Length, ejercicio 33, primer intento JS pendiente. Recursividad y variante iterativa TS de #070 aplazadas. Consultar [LeetCode](Leetcode/README.md) y [Progreso general](PROGRESO_PRACTICE.md).

La fase de React + TypeScript de este roadmap queda **pausada**, no cancelada. React se detuvo después del Ejercicio 4 del Bloque 8.

Completados:

- React Bloque 1 — Componentes, props y renderizado.
- React Bloque 2 — Estado local y formularios controlados.
- React Bloque 3 — Effects y ciclo de vida.
- React Bloque 4 — Custom Hooks; bloque corto y deliberado de 3 ejercicios.
- React Bloque 5 — useRef; 5 ejercicios.
- React Bloque 6 — useMemo y useCallback; 5 ejercicios.
- React Bloque 7 — useReducer; 4 ejercicios, cerrado intencionadamente sin un quinto ejercicio repetitivo.

Total React completado: 53 ejercicios.

Se han practicado componentes, props, estado, formularios, effects, custom hooks básicos, `useRef`, `useMemo`, `useCallback`, `React.memo`, `useReducer` y Context API básico con estado, funciones, props drilling y autenticación simple.

Bloque 8 — Context API: PAUSADO / INCOMPLETO; parcialmente completado con 4 ejercicios. Último ejercicio completado: Ejercicio 4 — Auth Context. No se considera terminado.

Al retomar React: React → Bloque 8 → Context API → Ejercicio 5 → `useAuth.ts`. El custom hook seguro, Context con `undefined` y la detección de Provider ausente siguen pendientes; no se han implementado ni aprendido.

Consultar [Progreso React](React/PROGRESO_REACT.md) para continuar y [Progreso general](PROGRESO_PRACTICE.md) para el estado de todas las tecnologías.

## Fases previstas

| Fase | Alcance | Estado |
|---|---|---|
| 1 | React + TypeScript — fundamentos prácticos de componentes, estado, effects, extracción de lógica reutilizable, refs, memoización cuando aporte valor, transiciones de estado local y Context API. | React pausado temporalmente; Bloques 1–7 completados; Bloque 8 — Context API parcialmente completado con 4 ejercicios. Total: 53 ejercicios. |
| 2 | Node.js + Express + TypeScript — fundamentos de backend y APIs REST. | Prevista; no iniciada. |
| 3 | React — routing, server state y TanStack Query. | Prevista; no iniciada. |
| 4 | Backend — base de datos, autenticación y testing. React — testing y optimización. | Prevista; no iniciada. |
| 5 | Next.js y proyecto Full Stack integrador. | Prevista; no iniciada. |

La prioridad **actual** es la práctica gradual de algoritmos de entrevistas (LeetCode; JavaScript antes de TypeScript). React queda pausado temporalmente; cuando se retome, Context API continuará desde el Ejercicio 5 — `useAuth.ts`. Las fases previstas se adaptarán al progreso demostrado; no son una lista rígida ni implican preparar ahora documentación de bloques futuros adicionales.

La práctica avanzada de custom hooks (`useDebounce`, `useFetchUser`, composición avanzada y hooks genéricos avanzados) queda aplazada, no abandonada, para una futura revisión con más experiencia práctica; no bloquea esta progresión.

## Pista paralela — algoritmos y entrevistas

- 32 problemas LeetCode en JS y TS. Patrones: Hash Map, Set, Two Pointers, Frequency Counting, Stack, Binary Search, Sliding Window fija y variable, Linked Lists, recorridos de strings, recursión, memoización y Bottom-Up.
- Siguiente: #1456 (Medium), ventana fija. Consolidar patrones antes de subir dificultad; combinar nuevos ejercicios con repasos sin pistas de ejercicios previos. Reforzar invariantes, orden de actualización de punteros y detección de casos límite.
- Repaso futuro: Call Stack, variables locales, propagación de retornos y recursión ramificada. Aplazar árboles recursivos hasta reforzar estos conceptos; no exigir la variante iterativa TS de #070 ahora.
- Codewars *Simple Pig Latin* practicado en conversación; el listado inicial del repositorio contiene su README, pero no soluciones.
- Esta pista es paralela al roadmap Full Stack; **no implica que las fases de backend u otras tecnologías ya se hayan iniciado**.

## Historial y continuidad

- [JavaScript](Javascript/PROGRESO_JAVASCRIPT.md) conserva su estado y punto de retorno.
- [TypeScript](TypeScript/PROGRESO_TYPESCRIPT.md) conserva los Bloques 1–6 completados y el Bloque 7 pausado tras siete ejercicios.
- [Testing](Testing/PROGRESO_TESTING.md) conserva la práctica de fundamentos de Vitest; pausado durante el foco de algoritmos.
- [React](React/PROGRESO_REACT.md) era la tecnología que se estaba practicando y queda pausado temporalmente. Los Bloques 1–7 están completados y el Bloque 8 está parcialmente completado con 4 ejercicios; total React: 53 ejercicios. Continuación: React → Bloque 8 → Context API → Ejercicio 5 → `useAuth.ts`.

## Criterios de progresión

- Priorizar aplicación práctica sobre teoría repetitiva.
- Aumentar la dificultad de forma gradual.
- No repetir conceptos aislados cuando ya están suficientemente consolidados; integrarlos en ejercicios posteriores.
- No proporcionar soluciones completas sin la petición explícita `dame la respuesta`.
- Dar pistas progresivas, revisar cada intento y presentar primero el nombre del archivo y después el enunciado.
- Corregir primero el código del alumno antes de introducir conceptos nuevos; no adelantar código completo innecesariamente ni alargar bloques ya comprendidos.
- No subir demasiado la dificultad de golpe; si un ejercicio resulta demasiado complejo, simplificarlo manteniendo el objetivo conceptual.
- Tras un ejercicio correcto, dar primero una breve explicación conversacional de lo conseguido y de la idea clave; después proporcionar la documentación lista para copiar y pegar según [las reglas generales de práctica](PROGRESO_PRACTICE.md#reglas-generales-de-práctica).
- El bloque copiable debe contener únicamente el comentario JSDoc en inglés con Explanation, Time Complexity y Space Complexity, sin texto introductorio ni conclusiones ajenas dentro del bloque. Cada línea interior debe comenzar por ` * `; conservar los delimitadores `/**` y ` */`.
- Mantener React orientado a situaciones reales de frontend y entrevistas junior/intermediate, sin introducir arquitectura o librerías antes de necesitarlas.
- Los custom hooks avanzados quedan aplazados, no abandonados; no exigirlos para continuar.
- Los patrones avanzados de refs también quedan aplazados; memoizar una función no aporta automáticamente una mejora de rendimiento.
- Enseñar primero Context de forma aislada; evitar Providers innecesarios y no combinarlo con `useReducer` hasta comprender su mecánica básica.
