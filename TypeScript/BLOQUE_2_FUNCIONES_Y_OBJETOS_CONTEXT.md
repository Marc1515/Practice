# Bloque 2 — Funciones y objetos

## Objetivo

Tipar funciones y estructuras de objetos para trabajar con datos y callbacks de forma segura.

## Conceptos

- tipado de objetos
- funciones
- arrays de objetos
- callbacks tipados
- propiedades opcionales
- readonly
- tipos de parámetros
- tipos de retorno
- creación y reutilización de `type` aliases
- composición de tipos y objetos anidados
- creación de nuevos objetos sin mutar los originales
- uso de `const` frente a `let`
- comprobación de propiedades opcionales antes de utilizarlas
- introducción básica a literal unions y narrowing mediante condiciones
- uso de `reduce` y `filter` con arrays de objetos tipados
- callbacks tipados directamente en la firma y mediante un `type` alias

## Ejercicios completados

Bloque completado: 11 ejercicios.

- [x] Ejercicio 1 — [getUserSummary](02-funciones-y-objetos/01-get-user-summary.ts): creación de `type User`, objeto y parámetro tipados, y retorno explícito.
- [x] Ejercicio 2 — [updateUserStatus](02-funciones-y-objetos/02-update-user-status.ts): nuevo objeto `User` sin modificar el original e inmutabilidad básica.
- [x] Ejercicio 3 — [getUserLabel](02-funciones-y-objetos/03-get-user-label.ts): literal union `"admin" | "user"` y narrowing básico mediante condiciones.
- [x] Ejercicio 4 — [getProductSummary](02-funciones-y-objetos/04-get-product-summary.ts): propiedad `discount?: number`, comprobación contra `undefined` y asignación directa con `const`.
- [x] Ejercicio 5 — [updateProductPrice](02-funciones-y-objetos/05-update-product-price.ts): propiedad `readonly id` y creación de un nuevo producto sin modificar el original.
- [x] Ejercicio 6 — [calculateInventoryValue](02-funciones-y-objetos/06-calculate-inventory-value.ts): parámetro `Product[]`, array de objetos tipados, suma con `reduce` y retorno `number`.
- [x] Ejercicio 7 — [getOrderSummary](02-funciones-y-objetos/07-get-order-summary.ts): composición de tipos con `Customer` dentro de `Order`.
- [x] Ejercicio 8 — [getUserContact](02-funciones-y-objetos/08-get-user-contact.ts): composición de tipos mediante `address?: Address`, comprobación del objeto anidado opcional y uso de `const`.
- [x] Ejercicio 9 — [getOrderTotal](02-funciones-y-objetos/09-get-order-total.ts): tipos relacionados `Product → OrderItem → Order`, arrays de objetos anidados y total con `reduce`.
- [x] Ejercicio 10 — [processUser](02-funciones-y-objetos/10-process-user.ts): callback tipado directamente como `(user: User) => string`, ejecución y retorno de su resultado.
- [x] Ejercicio 11 — [filterUsers](02-funciones-y-objetos/11-filter-users.ts): alias `type UserFilter = (user: User) => boolean`, reutilización en la firma, `filter` y entrada y retorno `User[]`.

## Conceptos dominados

Conceptos suficientemente asentados para continuar:

- creación y reutilización de `type` para describir objetos
- objetos y parámetros tipados, incluido el uso de tipos personalizados como parámetros
- comprensión de los tipos de retorno, aunque debe reforzarse el hábito de escribirlos explícitamente
- arrays de objetos tipados como `User[]`, `Product[]` y `OrderItem[]`
- composición de tipos y acceso a objetos anidados
- propiedades opcionales y comprobaciones de `undefined` o de presencia antes de utilizarlas
- uso básico de `readonly` en propiedades
- creación de nuevos objetos evitando mutaciones del objeto original
- uso de `const` cuando el valor se asigna al crear la variable y no se reasigna
- uso de `reduce` para calcular totales sobre arrays de objetos

Los callbacks tipados tienen una comprensión inicial suficiente para continuar, pero no se consideran completamente dominados. Se ha practicado su declaración en la firma, su representación mediante un alias, su ejecución y su uso con `filter`; requieren refuerzo posterior.

## Dificultades detectadas

- Se suele olvidar el tipo de retorno explícito porque TypeScript lo infiere y no muestra error. Debe seguir practicándose su escritura, aunque se comprenda el tipo que devuelve la función.
- Al principio se intentó inicializar una variable con `const` y reasignarla después. La duda está resuelta: si se conoce el valor final al crearla, se asigna directamente con `const`; `let` se reserva para cuando hace falta reasignar.
- Los callbacks tipados son la parte menos asentada del bloque. La sintaxis `(user: User) => string` todavía resulta visualmente difícil de leer.
- Hubo confusión entre un objeto de tipo `User`, una función que recibe un `User` y un alias que representa una función. Ya se entiende la estructura general, pero esta distinción necesita consolidarse con práctica progresiva.

## Próximo paso

Bloque 2 completado tras 11 ejercicios. Al cerrarlo, el siguiente paso fue [Bloque 3 — Unions, literals y narrowing](BLOQUE_3_UNIONS_LITERALS_Y_NARROWING_CONTEXT.md), desde el Ejercicio 1. Para el punto de continuación actual, consultar [Progreso TypeScript](PROGRESO_TYPESCRIPT.md).

No continuar ahora con ejercicios repetitivos exclusivamente de callbacks. Los callbacks tipados deberán reaparecer de forma natural en futuros bloques, combinados con otros conceptos, para reforzarlos sin detener el avance.

## Notas para el LLM

- No dar la solución completa de un ejercicio salvo que el usuario diga explícitamente "dame la respuesta".
- Dar pistas progresivas cuando haya errores.
- Cuando un ejercicio sea correcto, añadir explicación, Time Complexity y Space Complexity.
- Incrementar progresivamente la dificultad.
- Priorizar conocimientos útiles para un desarrollador junior y para entrevistas.
- No introducir conceptos avanzados antes de que los fundamentos anteriores estén asentados.
- Presentar primero el nombre del archivo y después el enunciado listo para copiar/pegar.
- No escribir por adelantado las partes que el alumno debe resolver, como `type`, firmas o implementación.
- Recordar que los tipos de retorno deben escribirse explícitamente durante la práctica.
- Reforzar los callbacks tipados progresivamente en futuros bloques; su comprensión es inicial y no justifica prolongar este bloque con ejercicios repetitivos exclusivamente de callbacks.
