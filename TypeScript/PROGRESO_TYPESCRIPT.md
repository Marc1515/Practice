# Progreso TypeScript

## Estado actual

Bloque actual: 7 — TypeScript asíncrono y APIs (PAUSADO)

Último ejercicio completado: Bloque 7 — Ejercicio 7 — fetchUsers / getUserEmails ([07-fetch-and-validate-users.ts](07-typescript-asincrono-y-apis/07-fetch-and-validate-users.ts)).

Estado: Bloques 1, 2, 3, 4, 5 y 6 completados. Bloque 7 PAUSADO tras completar la fase introductoria con 7 ejercicios. Parte avanzada pendiente; Bloque 8 no iniciado.

El Bloque 1 se cerró después de 16 ejercicios; los conceptos básicos de tipos están suficientemente asentados para avanzar.

El Bloque 2 se cerró después de 11 ejercicios. Los callbacks tipados tienen una comprensión inicial suficiente para avanzar y deberán reforzarse progresivamente junto con otros conceptos, sin prolongar el bloque con ejercicios repetitivos. También debe reforzarse el hábito de escribir los tipos de retorno explícitamente.

El Bloque 3 se cerró después de 14 ejercicios. Unions, literal unions y narrowing están suficientemente asentados, incluido su uso con búsquedas, arrays, cálculos y objetos anidados. Reutilizarlos en problemas posteriores sin repetir innecesariamente ejercicios de discriminated unions con `switch` y retorno de un string.

Bloque 4 — Interfaces y Type Aliases: COMPLETADO. Ejercicios completados: 7. Se han practicado interfaces y aliases, `readonly`, propiedades opcionales, `extends`, composición, discriminated unions anidadas, control-flow narrowing, normalización de respuestas de API y modelado de entidades. También se ha reforzado el cálculo de máximos y estadísticas en una pasada, la transformación sin modificar los datos originales y la reducción de lógica duplicada. El detalle y los ejemplos están en el [contexto del Bloque 4](BLOQUE_4_INTERFACES_Y_TYPE_ALIASES_CONTEXT.md).

Bloque 5 — Generics: COMPLETADO. Ejercicios completados: 27. Último ejercicio: `filterPropertyReport`. El ejercicio 25 válido es `createLabeledItem`. Se han practicado funciones e interfaces genéricas, parámetros independientes, inferencia, restricciones con `extends`, `keyof` y `T[K]`, métodos de arrays, valores únicos y actualizaciones inmutables. El [contexto del Bloque 5](BLOQUE_5_GENERICS_CONTEXT.md) contiene los 27 ejercicios, ejemplos y la explicación detallada de los ejercicios 25–27.

La mejora permite continuar, pero todavía deben reforzarse la lectura de firmas complejas, la diferencia entre `K` y `T[K]`, la interpretación de `T[K][]` y la conexión de funciones con interfaces de dos parámetros. Los retornos de los ejercicios 26 y 27 requirieron corrección. La propuesta inicial del ejercicio 25 se sustituyó por ser demasiado avanzada; no cuenta como contenido completado. Introducir nuevas dificultades de una en una y consolidar estas relaciones gradualmente en bloques posteriores, sin afirmar un dominio completo de todas las combinaciones.

Bloque 6 — Utility Types y modelado: COMPLETADO. Ejercicios completados: 12, todos disponibles en la carpeta del bloque. Último ejercicio: `buildTeamUpdateReport`. Se han consolidado la composición de `Partial`, `Pick`, `Omit`, `Required`, `Readonly` y `Record`, el modelado de DTOs, la selección explícita de datos públicos, los defaults con `??`, el orden del spread y las actualizaciones inmutables. Se ha distinguido el sistema de tipos del comportamiento en ejecución y simplificado la acumulación con claves dinámicas. El [contexto del Bloque 6](BLOQUE_6_TIPOS_UTILITARIOS_Y_MODELADO_CONTEXT.md) recoge los ejercicios, las dudas resueltas y las complejidades, incluido O(n) temporal y espacial para el informe final.

Bloque 7 — TypeScript asíncrono y APIs: PAUSADO. Fase introductoria completada con 7 ejercicios, todos guardados en el proyecto. Se han practicado `Promise<T>`, `resolve` y `reject`, `async/await`, `try/catch`, `instanceof Error`, interfaces y respuestas genéricas discriminadas, `fetch()` básico, `response.ok` y validación manual de objetos y arrays. El último ejercicio combina `every()`, un type predicate, `filter()` y `map()`; fue considerablemente más difícil y requirió más apoyo.

Quedan pendientes los guards reutilizables, predicates sobre `unknown[]`, validación HTTP genérica, helpers HTTP reutilizables, errores HTTP avanzados e integración en aplicaciones reales. La validación en ejecución del ejercicio 7 está realizada; el proceso estático completo todavía puede reforzarse. El [contexto del Bloque 7](BLOQUE_7_TYPESCRIPT_ASINCRONO_Y_APIS_CONTEXT.md) conserva los siete ejercicios, dificultades, complejidades y el punto de retorno.

Después de pausar este itinerario se practicó React y, actualmente, LeetCode (35 problemas en JS y TS a 17-12-2026). Se han reforzado genéricos de Map y Set, interfaces de nodos, tipos de retorno, nullish coalescing y non-null assertion. En #904 se distinguió un valor por defecto de una garantía de existencia basada en la invariante del algoritmo; `!` no comprueba nada en ejecución. Consultar [Leetcode/README.md](../Leetcode/README.md). En #167 se reforzó el contrato de retorno con throw y en #049 los genéricos de Map y narrowing. El Bloque 8 no se ha iniciado.

## Bloques

- [x] Bloque 1 — [Fundamentos de tipos](BLOQUE_1_FUNDAMENTOS_DE_TIPOS_CONTEXT.md)
- [x] Bloque 2 — [Funciones y objetos](BLOQUE_2_FUNCIONES_Y_OBJETOS_CONTEXT.md)
- [x] Bloque 3 — [Unions, literals y narrowing](BLOQUE_3_UNIONS_LITERALS_Y_NARROWING_CONTEXT.md)
- [x] Bloque 4 — [Interfaces y Type Aliases](BLOQUE_4_INTERFACES_Y_TYPE_ALIASES_CONTEXT.md)
- [x] Bloque 5 — [Generics](BLOQUE_5_GENERICS_CONTEXT.md)
- [x] Bloque 6 — [Utility Types y modelado](BLOQUE_6_TIPOS_UTILITARIOS_Y_MODELADO_CONTEXT.md)
- [ ] Bloque 7 — [TypeScript asíncrono y APIs](BLOQUE_7_TYPESCRIPT_ASINCRONO_Y_APIS_CONTEXT.md) — PAUSADO: fase introductoria completada (7 ejercicios); parte avanzada pendiente.
- [ ] Bloque 8 — [Patrones reales](BLOQUE_8_PATRONES_REALES_CONTEXT.md)
- [ ] Bloque 9 — [Problemas tipo entrevista](09-problemas-tipo-entrevista/)

## Ruta activa

Foco general activo: LeetCode; siguiente ejercicio 36, por seleccionar. Punto de retorno de TypeScript conservado: Bloque 7 → TypeScript asíncrono y APIs → pausa tras el Ejercicio 7.

Contexto: [Bloque 7 — TypeScript asíncrono y APIs](BLOQUE_7_TYPESCRIPT_ASINCRONO_Y_APIS_CONTEXT.md).

## Próximo ejercicio

No hay un próximo ejercicio activo mientras dure la pausa. Si se retoma este bloque, continuar desde el Ejercicio 8, todavía sin definir, tras revisar brevemente la validación del Ejercicio 7 y reforzar gradualmente `unknown[]` y guards reutilizables.

Carpeta: [07-typescript-asincrono-y-apis](07-typescript-asincrono-y-apis/).

No iniciar automáticamente el Ejercicio 8, el Bloque 8 ni una ruta de React; la siguiente etapa requiere una decisión del usuario.

## Filosofía de aprendizaje

No repetir innecesariamente todos los ejercicios realizados anteriormente en JavaScript.

Utilizar problemas sencillos cuando sirvan para aprender una característica concreta de TypeScript.

El objetivo principal es aprender el sistema de tipos y aplicar TypeScript progresivamente a situaciones reales.

Las carpetas de ejercicios empiezan vacías. El bloque 9 se reserva para combinar TypeScript con lógica y problemas de entrevistas; no necesita archivo CONTEXT por ahora.
