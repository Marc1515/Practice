# Bloque 2 — Estado local y formularios controlados

## Estado

Completado.

Ejercicios completados: 11/11.

## Objetivo

Practicar `useState` con valores primitivos, objetos y arrays; actualizar estado de forma inmutable; construir formularios controlados; trabajar con eventos tipados; y distinguir estado real de estado derivado.

## Conceptos practicados

- `useState`
- actualización directa frente a actualización funcional
- `setState(prev => ...)`
- estado booleano
- arrays en estado
- objetos en estado
- inmutabilidad con spread
- agregar elementos con `[...prev, newItem]`
- eliminar elementos con `filter`
- actualizar elementos concretos con `map`
- actualizar propiedades de objetos con `{ ...prev, property: value }`
- formularios controlados
- `FormEvent<HTMLFormElement>`
- `event.preventDefault()`
- inputs `text`, `number` y `checkbox`
- `event.target.value`
- `event.target.valueAsNumber`
- `event.target.checked`
- unions de literales para estados permitidos
- `keyof`
- indexed access types `T[K]`
- handlers genéricos ligados al tipo de una propiedad
- estado derivado
- integración de varias operaciones CRUD locales en un componente

## Ejercicios completados

1. `Counter.tsx` — Incrementar, decrementar y resetear un contador; uso de actualización funcional cuando el nuevo estado depende del anterior.
2. `UserForm.tsx` — Formulario controlado de nombre y email, validación sencilla, submit y reset.
3. `VisibilityToggle.tsx` — Estado booleano y renderizado condicional.
4. `TaskList.tsx` — Añadir y eliminar tareas de forma inmutable.
5. `TaskStatusList.tsx` — Actualizar una tarea concreta usando `map` y object spread.
6. `UserSettings.tsx` — Actualización inmutable de un objeto con varias propiedades.
7. `ProfileEditor.tsx` — Varios inputs controlados sobre un único objeto de estado.
8. `GenericProfileEditor.tsx` — Handler reutilizable con `keyof Profile` para actualizar propiedades dinámicamente.
9. `AccountSettings.tsx` — Handler genérico `K extends keyof AccountSettings` con valor tipado como `AccountSettings[K]`; práctica con string, number y boolean.
10. `FilteredTaskList.tsx` — Filtro como estado y lista filtrada como estado derivado, evitando duplicar información en `useState`.
11. `TaskManager.tsx` — Integración: alta, toggle, borrado, filtros, estadísticas y cálculo de un nuevo id.

## Conceptos consolidados

El alumno puede elegir el patrón de actualización adecuado según el tipo de estado:

- valor dependiente del anterior → actualización funcional
- array: add → spread
- array: delete → `filter`
- array: update → `map`
- object → object spread
- boolean toggle → negación del valor anterior

Comprende que un input controlado usa el estado de React como fuente de verdad.

También distingue estado almacenado de estado derivado: valores como listas filtradas, totales o contadores que pueden calcularse desde otro estado no necesitan su propio `useState`.

## Puntos TypeScript reforzados

- `keyof`
- `AccountSettings[K]`
- genéricos aplicados a handlers
- string literal unions
- tipado de eventos de formularios
- diferencia entre `value`, `valueAsNumber` y `checked`

## Dificultades detectadas

Fue necesario reforzar cuándo usar actualización funcional, cómo actualizar estructuras sin mutarlas y cómo tipar un handler genérico que relacione una clave con el tipo exacto de su valor. Los ejercicios finales muestran comprensión práctica de estos patrones.

## Resultado del bloque

Bloque completado. El alumno puede manejar estado local y formularios controlados con TypeScript y está preparado para combinar este estado con efectos y operaciones asíncronas.

## Notas para el LLM

- No subir demasiado la dificultad de golpe; si un ejercicio resulta demasiado complejo, simplificarlo manteniendo el objetivo conceptual.
- Aplicar las [reglas generales de práctica actuales](../PROGRESO_PRACTICE.md#reglas-generales-de-práctica): no adelantar código completo innecesariamente, corregir primero el intento del alumno antes de introducir conceptos nuevos, incrementar dificultad gradualmente, priorizar React útil para entrevistas junior/intermediate y trabajo real y no alargar bloques ya comprendidos.
- No dar una solución completa salvo petición explícita `dame la respuesta`.
- Dar pistas progresivas.
- Presentar nombre de archivo antes del enunciado.
- Tras una solución correcta, dar primero una breve explicación conversacional de lo conseguido y de la idea clave; después proporcionar la documentación lista para copiar y pegar.
- Presentar la documentación en un bloque de código Markdown con botón de copiar que contenga únicamente el comentario JSDoc con Explicación, Time Complexity y Space Complexity, sin texto introductorio ni conclusiones ajenas dentro del bloque. Cada línea interior debe comenzar por ` * `, incluidas las líneas de separación; conservar los delimitadores `/**` y ` */`.
- No crear estado adicional cuando un valor pueda derivarse claramente del estado existente.
- Seguir reforzando inmutabilidad y tipos seguros sin convertir cada ejercicio en un ejercicio avanzado de TypeScript.
