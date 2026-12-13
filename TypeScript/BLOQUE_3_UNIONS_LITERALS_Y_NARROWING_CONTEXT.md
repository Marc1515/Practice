# Bloque 3 — Unions, literals y narrowing

## Objetivo

Representar valores con distintas formas y acotar sus tipos antes de utilizarlos.

## Conceptos

- union types
- literal types
- typeof
- narrowing
- discriminated unions
- operador in
- manejo seguro de distintos tipos
- type aliases para unions y literal unions
- narrowing progresivo y eliminación de posibilidades después de `return`
- unions de objetos con distintas estructuras y unions mixtos de primitivos y objetos
- unions en tipos de retorno como `User | undefined`
- búsquedas con `find` según el tipo del parámetro
- discriminated unions en arrays, cálculos con `reduce` y acumuladores de objetos
- narrowing anidado y combinación de `typeof`, `in` y propiedades discriminantes

## Ejercicios completados

Estado: COMPLETADO. 14 ejercicios realizados.

- [x] Ejercicio 1 — [formatIdentifier](03-unions-literals-y-narrowing/01-format-identifier.ts): union `number | string`, narrowing con `typeof` y uso seguro de `toUpperCase()`.
- [x] Ejercicio 2 — [formatUserRole](03-unions-literals-y-narrowing/02-format-user-role.ts): literal union reutilizable mediante `type Role` y `switch` sobre valores literales.
- [x] Ejercicio 3 — [formatValue](03-unions-literals-y-narrowing/03-format-value.ts): union `number | string | boolean` y narrowing de primitivos con `typeof`.
- [x] Ejercicio 4 — [getPermissionMessage](03-unions-literals-y-narrowing/04-get-permission-message.ts): dos literal unions (`Role` y `Status`), descarte de `inactive` mediante `return` y selección por rol.
- [x] Ejercicio 5 — [formatAccount](03-unions-literals-y-narrowing/05-format-account.ts): union `PersonalAccount | BusinessAccount` y narrowing mediante `"name" in account`.
- [x] Ejercicio 6 — [getPaymentMessage](03-unions-literals-y-narrowing/06-get-payment-message.ts): primera discriminated union formal, propiedad discriminante `method` y acceso a propiedades específicas dentro de `switch`.
- [x] Ejercicio 7 — [handleApiResponse](03-unions-literals-y-narrowing/07-handle-api-response.ts): estados `success | error | loading`, narrowing mediante `status` y uso de los datos reales de cada respuesta.
- [x] Ejercicio 8 — [handleNotification](03-unions-literals-y-narrowing/08-handle-notification.ts): variantes `email | sms | push` y consolidación del narrowing mediante la propiedad discriminante `type`.
- [x] Ejercicio 9 — [findUser](03-unions-literals-y-narrowing/09-find-user.ts): búsqueda por ID o email según `number | string`, uso de `find`, retorno `User | undefined` y aprovechamiento del tipo restante tras `return`.
- [x] Ejercicio 10 — [calculateOrderTotal](03-unions-literals-y-narrowing/10-calculate-order-total.ts): `OrderItem[]`, discriminated unions dentro de `reduce` y distintas fórmulas para productos físicos, digitales y suscripciones.
- [x] Ejercicio 11 — [processSearchResult](03-unions-literals-y-narrowing/11-process-search-result.ts): narrowing progresivo con `if / else if / else`, descarte de variantes y acceso al tipo restante sin comprobaciones redundantes.
- [x] Ejercicio 12 — [formatSearchQuery](03-unions-literals-y-narrowing/12-format-search-query.ts): union `number | string | EmailQuery | UsernameQuery` y narrowing en fases combinando `typeof` e `in`.
- [x] Ejercicio 13 — [summarizeTransactions](03-unions-literals-y-narrowing/13-summarize-transactions.ts): discriminated union `purchase | refund | transfer`, array y `reduce`, retorno `TransactionSummary` y acumulador inferido desde el objeto inicial. Se crea un nuevo acumulador en cada iteración y se adaptan los contadores y el balance a cada variante.
- [x] Ejercicio 14 — [formatSupportRequest](03-unions-literals-y-narrowing/14-format-support-request.ts): union principal `BugReport | FeatureRequest | AccountIssue`, `switch` por `type`, union interno en `BugReport.details` y segundo nivel de narrowing con `typeof`; literal unions adicionales en `severity`, `priority` e `issue`.

## Conceptos dominados

Conceptos suficientemente asentados para continuar:

- union types, literal union types y aliases reutilizables mediante `type`
- narrowing con `typeof`, con `in` y mediante comparación de valores literales
- narrowing progresivo y eliminación de posibilidades después de `return`
- deducción del único tipo restante sin comprobaciones redundantes
- discriminated unions y propiedades discriminantes
- unions de objetos con distintas estructuras
- unions que combinan primitivos y objetos
- unions en tipos de retorno como `User | undefined`
- narrowing en búsquedas, arrays y callbacks de `reduce`
- adaptación de cálculos y acumuladores según la variante de una union
- narrowing anidado y combinación de varias técnicas en una misma función
- acceso seguro a propiedades específicas y uso de los datos reales del objeto

El nivel evolucionó desde comprobaciones de primitivos y selección de mensajes hasta búsquedas, arrays, cálculos, acumuladores, objetos anidados y unions internos. El usuario utiliza discriminated unions con bastante autonomía; los últimos ejercicios muestran un nivel suficiente para avanzar sin repetir el patrón `union + switch + return string`.

## Dificultades detectadas

- Sigue olvidando ocasionalmente escribir el tipo de retorno explícito porque TypeScript lo infiere y no muestra error. Debe reforzarse este hábito en los siguientes bloques.
- El operador `in` generó confusión inicial: se intentó colocar el objeto a su izquierda. La duda está resuelta y se comprende la sintaxis `"property" in object`.
- Inicialmente se pensaba que había que comprobar todos los tipos de una union incluso después de descartar los demás. Ahora se comprende que TypeScript deduce el único tipo restante y permite evitar comprobaciones redundantes.
- Los primeros ejercicios con discriminated unions resultaron fáciles y repetitivos. El usuario pidió aumentar la dificultad y variar los patrones; se respondió combinando narrowing con búsquedas, cálculos, arrays y objetos anidados. Evitar repetir ejercicios casi idénticos cuando el concepto ya esté asentado.

## Próximo paso

Bloque 3 completado tras 14 ejercicios. Se cierra el bloque porque el nivel mostrado es suficiente para avanzar.

Al cerrar este bloque, el siguiente paso fue [Bloque 4 — Interfaces y Type Aliases](BLOQUE_4_INTERFACES_Y_TYPE_ALIASES_CONTEXT.md), desde el Ejercicio 1. Para el punto de continuación actual, consultar [Progreso TypeScript](PROGRESO_TYPESCRIPT.md).

No continuar creando ejercicios repetitivos únicamente sobre discriminated unions. Reutilizar estos conceptos de forma natural en bloques posteriores cuando ayuden a resolver problemas reales.

## Notas para el LLM

- No dar la solución completa de un ejercicio salvo que el usuario diga explícitamente "dame la respuesta".
- Dar pistas progresivas cuando haya errores.
- Cuando un ejercicio sea correcto, añadir explicación, Time Complexity y Space Complexity.
- Incrementar progresivamente la dificultad.
- Priorizar conocimientos útiles para un desarrollador junior/intermedio y para entrevistas.
- No introducir conceptos avanzados antes de que los fundamentos anteriores estén asentados.
- Evitar ejercicios excesivamente repetitivos una vez que un patrón esté asentado.
- Combinar conceptos anteriores con los nuevos para aumentar progresivamente la dificultad.
- Presentar primero el nombre del archivo y después el enunciado listo para copiar y pegar.
- No escribir por adelantado las partes que el alumno debe resolver, como `type`, `interface`, firmas o implementación.
- Seguir reforzando el hábito de escribir explícitamente los tipos de retorno.
