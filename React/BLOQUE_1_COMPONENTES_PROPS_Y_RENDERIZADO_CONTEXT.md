# Bloque 1 — Componentes, props y renderizado

## Estado

Completado.

Ejercicios completados: 5/5.

## Objetivo

Consolidar los fundamentos de React con TypeScript mediante componentes funcionales, props tipadas, composición, renderizado condicional, listas y comunicación padre-hijo.

## Conceptos practicados

- componentes funcionales
- props tipadas con TypeScript
- destructuring de props
- props spread
- string literal unions para contratos de props
- composición de componentes
- `Pick` para reutilizar partes de contratos existentes
- renderizado condicional con ternarios y `&&`
- renderizado de listas con `map`
- keys estables
- tratamiento de listas vacías
- callbacks tipados enviados mediante props
- diferencia entre pasar una función y ejecutarla
- wrappers como `() => callback(id)` para pasar argumentos en eventos

## Ejercicios completados

1. `UserCard.tsx` — Componente reutilizable con `name`, `email` y `role` tipados.
2. `UserProfile.tsx` — Composición de `UserCard` con datos adicionales y reutilización de tipos mediante `Pick`.
3. `UserStatus.tsx` — Renderizado condicional de estados online/offline y admin.
4. `UserList.tsx` — Renderizado de listas, `key` estable y fallback cuando no existen usuarios.
5. `TeamDirectory.tsx` — Comunicación hijo-padre mediante un callback tipado que recibe el `id` del usuario seleccionado.

## Conceptos consolidados

El alumno puede crear componentes funcionales tipados, definir contratos claros de props, reutilizar componentes, renderizar colecciones y comunicar eventos al componente padre.

También comprende la diferencia entre:

- `handleClick` — referencia a una función.
- `handleClick()` — ejecución inmediata.
- `() => handleClick(id)` — función wrapper que React ejecutará posteriormente y que permite pasar argumentos.

## Dificultades detectadas

Al inicio fue útil reforzar la diferencia entre pasar una referencia de función y ejecutarla, especialmente en callbacks con argumentos. El concepto quedó posteriormente aplicado en eventos y cleanups.

## Resultado del bloque

Bloque completado. No se necesitan más ejercicios básicos de props o renderizado antes de continuar; estos conceptos seguirán apareciendo integrados en bloques posteriores.

## Notas para el LLM

- No subir demasiado la dificultad de golpe; si un ejercicio resulta demasiado complejo, simplificarlo manteniendo el objetivo conceptual.
- Aplicar las [reglas generales de práctica actuales](../PROGRESO_PRACTICE.md#reglas-generales-de-práctica): no adelantar código completo innecesariamente, corregir primero el intento del alumno antes de introducir conceptos nuevos, priorizar React útil para entrevistas junior/intermediate y trabajo real y no alargar bloques ya comprendidos.
- No proporcionar una solución completa salvo que el usuario diga explícitamente `dame la respuesta`.
- Dar pistas progresivas y revisar cada intento antes de avanzar.
- Presentar primero el nombre sugerido del archivo y después el enunciado.
- Cuando un ejercicio sea correcto, dar primero una breve explicación conversacional de lo conseguido y de la idea clave; después proporcionar la documentación lista para copiar y pegar.
- Presentar la documentación en un bloque de código Markdown con botón de copiar que contenga únicamente el comentario JSDoc con Explicación, Time Complexity y Space Complexity, sin texto introductorio ni conclusiones ajenas dentro del bloque. Cada línea interior debe comenzar por ` * `, incluidas las líneas de separación; conservar los delimitadores `/**` y ` */`.
- Mantener dificultad progresiva y evitar repetir conceptos ya dominados salvo que formen parte de un ejercicio integrador.
