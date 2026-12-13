# Bloque 1 — Fundamentos de tipos

## Objetivo

Aprender a describir y comprobar tipos en problemas sencillos, priorizando TypeScript sobre la dificultad algorítmica.

## Conceptos

- inferencia de tipos
- anotaciones de tipos
- string
- number
- boolean
- arrays
- tuplas básicas
- null
- undefined
- any
- unknown
- parámetros de funciones
- tipos de retorno
- parámetros opcionales
- valores por defecto

## Ejercicios completados

Bloque completado: 16 ejercicios.

- [x] Ejercicio 1 — [createUserMessage](01-fundamentos-de-tipos/01-create-user-message.ts): parámetros `string`, `number` y `boolean`, y retorno explícito.
- [x] Ejercicio 2 — [calculateTotalPrice](01-fundamentos-de-tipos/02-calculate-total-price.ts): array de números y acumulador tipado.
- [x] Ejercicio 3 — [formatUser](01-fundamentos-de-tipos/03-format-user.ts): objeto tipado mediante un `type` alias.
- [x] Ejercicio 4 — [formatProduct](01-fundamentos-de-tipos/04-format-product.ts): propiedad opcional y comprobación de `undefined`.
- [x] Ejercicio 5 — [formatCoordinate](01-fundamentos-de-tipos/05-format-coordinate.ts): tupla `[number, number, string]`.
- [x] Ejercicio 6 — [formatNickname](01-fundamentos-de-tipos/06-format-nickname.ts): unión `string | null` y narrowing.
- [x] Ejercicio 7 — [getFirstNumber](01-fundamentos-de-tipos/07-get-first-number.ts): retorno `number | undefined`.
- [x] Ejercicio 8 — [formatUserStatus](01-fundamentos-de-tipos/08-format-user-status.ts): unión de tipos literales y narrowing.
- [x] Ejercicio 9 — [formatId](01-fundamentos-de-tipos/09-format-id.ts): unión `number | string` y narrowing mediante `typeof`.
- [x] Ejercicio 10 — [formatOrderStatus](01-fundamentos-de-tipos/10-format-order-status.ts): `enum` y selección con `switch`.
- [x] Ejercicio 11 — [formatUnknownValue](01-fundamentos-de-tipos/11-format-unknown-value.ts): `unknown` y comprobación del tipo con `typeof`.
- [x] Ejercicio 12 — [formatAnyValue](01-fundamentos-de-tipos/12-format-any-value.ts): uso de `any` para comprender su diferencia con `unknown` y sus riesgos.
- [x] Ejercicio 13 — [formatGreeting](01-fundamentos-de-tipos/13-format-greeting.ts): parámetro opcional.
- [x] Ejercicio 14 — [createGreeting](01-fundamentos-de-tipos/14-create-greeting.ts): parámetro con valor por defecto.
- [x] Ejercicio 15 — [createDeveloperSummary](01-fundamentos-de-tipos/15-create-developer-summary.ts): integración de tipos básicos, array de strings, tupla, parámetro opcional, valor por defecto y `join`.
- [x] Ejercicio 16 — [calculateFinalPrice](01-fundamentos-de-tipos/16-calculate-final-price.ts): inferencia en variables internas, parámetro opcional, valor por defecto y retorno numérico con `Number(...toFixed(2))`.

## Conceptos dominados

- anotaciones de tipos e inferencia de tipos, también en variables internas
- tipos básicos: `string`, `number` y `boolean`
- arrays tipados: `number[]` y `string[]`
- tuplas con tipos definidos por posición
- objetos tipados y `type` aliases básicos
- propiedades opcionales y comprobaciones de `undefined`
- `null`, `undefined` y union types
- literal types para limitar los valores permitidos
- definición y uso básico de `enum`
- diferencia entre `unknown` y `any`
- type narrowing mediante comprobaciones de `null`, `undefined`, valores literales y `typeof`
- tipos de parámetros y tipos de retorno explícitos
- parámetros opcionales y parámetros con valores por defecto
- uso básico de `join` para unir strings de un array
- como aprendizaje secundario, precisión floating-point y comportamiento de `toFixed()`, que devuelve `string`, con conversión mediante `Number` para devolver un número

## Dificultades detectadas

Dudas resueltas durante el bloque:

- Diferencia entre tuplas de Python y TypeScript: las de TypeScript describen tipos por posición y no implican inmutabilidad por sí mismas.
- Sintaxis inicial de `enum`: declaración de miembros y acceso mediante `OrderStatus.Pending`, por ejemplo.
- Diferencia entre `unknown` y `any`: `unknown` exige narrowing antes de realizar operaciones específicas del tipo; `any` desactiva esas comprobaciones y puede ocultar errores en ejecución.
- Cuándo anotar e inferir: explicitar parámetros y retornos según el ejercicio y dejar que TypeScript infiera variables internas a partir de su inicialización.
- Parámetro opcional frente a valor por defecto: el opcional puede ser `undefined`; el valor por defecto se aplica cuando se omite el argumento o se pasa `undefined`.
- `toFixed()` devuelve un `string`; en el ejercicio 16 se convierte con `Number` para respetar el retorno numérico.
- La representación floating-point puede producir pequeñas diferencias decimales; dar formato con `toFixed(2)` no convierte la aritmética en decimal exacta.

Se instaló `tsx` para ejecutar los archivos TypeScript, incluido el ejercicio con `enum`, cuya sintaxis no se podía ejecutar directamente con Node en modo strip-only.

## Próximo paso

Bloque 1 completado tras 16 ejercicios. Los fundamentos de tipos están suficientemente asentados para avanzar.

Al cerrar este bloque, el siguiente paso fue [Bloque 2 — Funciones y objetos](BLOQUE_2_FUNCIONES_Y_OBJETOS_CONTEXT.md), desde el Ejercicio 1. Para el punto de continuación actual, consultar [Progreso TypeScript](PROGRESO_TYPESCRIPT.md).

## Notas para el LLM

- No dar la solución completa de un ejercicio salvo que el usuario diga explícitamente "dame la respuesta".
- Dar pistas progresivas cuando haya errores.
- Cuando un ejercicio sea correcto, añadir explicación y complejidad temporal y espacial.
- Incrementar progresivamente la dificultad.
- Priorizar conocimientos útiles para un desarrollador junior y para entrevistas.
- No introducir conceptos avanzados antes de que los fundamentos anteriores estén asentados.
