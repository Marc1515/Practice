# Bloque 4 — Interfaces y Type Aliases

## Objetivo

Definir y combinar contratos de datos reutilizables para modelar entidades.

Partir de la experiencia previa con `type` para aprender la sintaxis de `interface`, las diferencias prácticas entre ambos y cuándo usar cada uno. Trabajar `extends`, composición, modelado de entidades reales y reutilización de contratos.

## Conceptos

- interface
- type
- diferencias entre ambos
- extensión
- composición de tipos
- modelado de entidades
- `readonly` y propiedades opcionales con `?`
- interfaces base y especializadas mediante `extends`
- literal unions, union types y discriminated unions
- propiedades discriminantes y control-flow narrowing con `if`, `else` y `switch`
- estructuras anidadas y unions de entrada y salida
- transformación y normalización de datos con `map`, `join` y `reduce`
- acumuladores, estadísticas y máximos en una pasada

## Ejercicios completados

Estado: COMPLETADO. 7 ejercicios realizados.

- [x] Ejercicio 1 — [formatDeveloper](04-interfaces-y-type-aliases/01-format-developer.ts): `DeveloperRole` como literal union, `Developer` como interface, `readonly`, propiedad opcional `github` y reutilización de un `type` dentro de una interface.
- [x] Ejercicio 2 — [formatTeamMember](04-interfaces-y-type-aliases/02-format-team-member.ts): `TeamMember extends Person`, propiedades compartidas y reutilización sin duplicar el contrato base.
- [x] Ejercicio 3 — [getDevelopmentTeamStats](04-interfaces-y-type-aliases/03-get-development-team-stats.ts): `BaseDeveloper`, interfaces especializadas, union discriminada por `area`, estadísticas con `reduce` y máximo de experiencia sin ordenar. El retorno es `TeamStats`; el acumulador se infiere del objeto inicial y `mostExperiencedYears` conserva el máximo como estado auxiliar. El array vacío produce un error explícito.
- [x] Ejercicio 4 — [calculatePayrollSummary](04-interfaces-y-type-aliases/04-calculate-payroll-summary.ts): union `FullTimeEmployee | Contractor | Intern`, discriminante `employmentType`, narrowing con `switch` y `break`, fórmulas por subtipo y máximo salarial durante una única pasada O(n). El retorno es `PayrollSummary`; el array vacío produce un error explícito.
- [x] Ejercicio 5 — [normalizeApiResponse](04-interfaces-y-type-aliases/05-normalize-api-response.ts): union de entrada `ApiResponse` discriminada por `status`, union de salida `NormalizedResponse` discriminada por `ok`, datos anidados, narrowing con `if / else if / else` y mensajes de validación mediante `map()` y `join()`.
- [x] Ejercicio 6 — [processNotifications](04-interfaces-y-type-aliases/06-process-notifications.ts): elección autónoma de interfaces, aliases, `extends` y unions; `BaseNotification` compartida, narrowing por `channel`, transformación con `map()` y construcción común del objeto de salida después de calcular `preview`. No modifica los datos originales y devuelve `[]` para una entrada vacía.
- [x] Ejercicio 7 — [buildOrderSummaries](04-interfaces-y-type-aliases/07-build-order-summaries.ts): modelado integrador con `Customer`, `OrderItem`, `Order` y `OrderSummary`; unions `Delivery` y `Payment`, literal union `Status`, narrowing independiente de entrega y pago, y transformación sin mutar los pedidos originales.

En el ejercicio final, `buildOrderSummaries(orders: Order[]): OrderSummary[]` calcula `totalItems` y `subtotal` mediante un solo `reduce()` por pedido, además de `deliveryCost`, `total`, `deliveryDescription` y `paymentDescription`. No recorre los items por separado para cada estadística.

Time Complexity: O(n + m), donde n es el número de pedidos y m el número total de items entre todos los pedidos.

Space Complexity: O(n) para el array de resúmenes, con espacio auxiliar constante por pedido. Este análisis cuenta cada campo de texto como un valor; si se mide también la longitud variable de los textos construidos, debe añadirse su coste.

## Conceptos dominados

Conceptos suficientemente asentados para continuar:

- sintaxis de `interface` para describir estructuras de objetos
- uso de `type` para aliases de objetos, unions y literal unions
- diferencias prácticas y elección entre `interface` y `type`
- propiedades `readonly`, opcionales y reutilización de aliases dentro de interfaces
- interfaces base, extensión mediante `extends` y composición de contratos
- modelado autónomo de entidades con estructuras anidadas
- discriminated unions y acceso seguro a propiedades específicas mediante sus discriminantes
- control-flow narrowing con `if`, `else` y `switch`, incluido el último tipo restante
- unions de entrada y salida para transformar y normalizar respuestas de API
- separación de la lógica variable y la estructura común de salida
- transformación con `map()`, mensajes con `map()` y `join()`, y estadísticas con `reduce()`
- máximos y varios acumulados en una pasada, conservando los datos originales
- tipos de retorno explícitos en las funciones del bloque

El bloque partió de la experiencia previa usando `type` para objetos, unions, literal unions, aliases de callbacks y composición. La progresión pasó de aprender sintaxis y extensión a decidir el modelado y combinar contratos en un problema de pedidos. El uso de callbacks en `map()` y `reduce()` aporta práctica adicional; mantener el refuerzo gradual de callbacks tipados indicado en el Bloque 2.

## `interface` vs `type`

Una `interface` describe la estructura o contrato que debe cumplir un objeto. Un `type` asigna un nombre a un tipo y puede representar objetos, tipos primitivos o combinaciones de tipos. Ambos pueden modelar el mismo objeto; estos ejemplos son alternativas y se leen por separado:

```ts
interface User {
  name: string;
}
```

```ts
type User = {
  name: string;
};
```

Un alias también puede expresar un conjunto de valores o varias alternativas:

```ts
type Status = "pending" | "completed";
type ID = string | number;

interface Success {
  ok: true;
  data: string;
}

interface Failure {
  ok: false;
  message: string;
}

type Result = Success | Failure;
```

Las interfaces ofrecen una forma directa de extender contratos mediante `extends`. Este ejemplo reducido combina ideas de los dos primeros ejercicios:

```ts
type DeveloperRole = "frontend" | "backend" | "fullstack";

interface Person {
  readonly id: number;
  name: string;
}

interface Developer extends Person {
  role: DeveloperRole;
  github?: string;
}
```

`Developer` reutiliza las propiedades de `Person`. `readonly` impide reasignar `id` a través de ese contrato durante la comprobación de tipos; no congela el objeto en ejecución. `github?` permite omitir la propiedad y exige considerar su posible ausencia al utilizarla.

Usar `interface` para contratos de objetos relacionados y `type` para unions o literal unions es una convención útil, no una regla absoluta de «interface siempre para objetos». Un alias también modela objetos y ambos se usan en proyectos TypeScript. En este bloque se practicó `extends` para compartir propiedades y composición para incluir contratos dentro de otros: por ejemplo, `Order` contiene `Customer`, `OrderItem[]`, `Delivery` y `Payment`.

## Discriminated unions

Una discriminated union reúne variantes que comparten una propiedad con valores literales distintos. Esa propiedad discriminante permite identificar la variante y acceder con seguridad a sus propiedades específicas. Ejemplo reducido del modelo de pagos del ejercicio 7:

```ts
interface CardPayment {
  method: "card";
  lastFourDigits: string;
}

interface PaypalPayment {
  method: "paypal";
  email: string;
}

type Payment = CardPayment | PaypalPayment;
```

Aquí el discriminante es `method`. Comprobarlo con `if` reduce el tipo posible:

```ts
function describePayment(payment: Payment): string {
  if (payment.method === "card") {
    return payment.lastFourDigits; // payment es CardPayment
  } else {
    return payment.email; // solo queda PaypalPayment
  }
}
```

El mismo narrowing puede expresarse con `switch`:

```ts
function describePaymentWithSwitch(payment: Payment): string {
  switch (payment.method) {
    case "card":
      return payment.lastFourDigits;
    case "paypal":
      return payment.email;
  }
}
```

Esto es control-flow narrowing: TypeScript utiliza las condiciones y el flujo de ejecución para descartar posibilidades. Después de comprobar todas las variantes salvo una, el `else` puede trabajar con la restante sin repetir su condición. Si cada `case` termina con `return`, se sale de la función; si solo asigna o acumula valores, `break` evita continuar ejecutando el siguiente caso (fall-through), como en la nómina y las notificaciones.

El patrón aparece con `area`, `employmentType`, `status`, `channel` y `method`. En `normalizeApiResponse`, la entrada se distingue por `status` y la salida por el literal booleano `ok`: se transforman varias estructuras de API en un resultado común de éxito o error. En `buildOrderSummaries`, `delivery.type` y `payment.method` pertenecen a unions anidadas independientes; cada una necesita su propia comprobación.

## Buenas prácticas aprendidas

- No ordenar con `sort()` o `toSorted()` solo para encontrar un máximo o mínimo. Seguir el mejor valor durante una pasada cuesta O(n), frente al coste típico O(n log n) de ordenar.
- Calcular varias estadísticas en una sola pasada cuando comparten el recorrido: `totalItems` y `subtotal` se acumulan juntos en el ejercicio 7.
- Usar el acumulador de `reduce` como estado del recorrido cuando corresponda. Su tipo puede inferirse del valor inicial; el tipo de retorno explicita el contrato del resultado.
- Distinguir estado acumulado, variables auxiliares y datos de salida. Un contador o un máximo persisten entre iteraciones; el salario calculado para un empleado es un valor auxiliar; `PayrollSummary` define qué se devuelve. No toda variable de trabajo necesita formar parte de la salida.
- Evitar lógica duplicada: calcular primero lo que cambia según la variante y construir después la estructura común, como `preview` y el objeto de notificación procesada.
- No lanzar errores ante un array vacío si el contrato permite un resultado vacío: `map()` devuelve naturalmente `[]`. Los ejercicios 3 y 4 sí rechazan explícitamente arrays vacíos; documentar esa decisión y distinguirla de las transformaciones de los ejercicios 6 y 7.
- Conservar los datos originales. Actualizar un acumulador nuevo creado por `reduce()` no equivale a modificar los elementos de entrada.
- Usar propiedades discriminantes con valores literales para permitir el narrowing y acceder a las propiedades específicas en la rama adecuada.
- Mantener los retornos explícitos y contabilizar todos los recorridos al explicar la complejidad.

## Dificultades detectadas

Puntos trabajados durante el bloque:

- Elegir entre `interface` y `type` según el contrato que se quiere representar, sin convertir una convención en una prohibición de usar aliases para objetos.
- Evitar ordenar cuando solo se necesita un máximo y mantener el valor necesario durante una única iteración.
- Distinguir el estado que persiste entre iteraciones, los valores auxiliares y las propiedades del resultado, sin perder el seguimiento del máximo.
- Entender que el narrowing de un `case` no sustituye al control del flujo: usar `break` cuando corresponda para evitar fall-through.
- Aprovechar que TypeScript deduce la última variante en un `else`, sin comprobaciones redundantes.
- Separar la lógica específica de cada variante de la construcción común del resultado y evitar recorridos adicionales innecesarios.
- Elegir el comportamiento ante arrays vacíos según el contrato. En transformaciones con `map()` puede devolverse `[]` directamente.

Seguir reforzando el hábito de escribir retornos explícitos y los callbacks tipados de forma progresiva; no se presupone que toda la materia de callbacks esté consolidada por completar este bloque.

## Próximo paso

Bloque 4 completado tras 7 ejercicios. El ejercicio final integra modelado, composición, discriminated unions anidadas y transformación de datos con suficiente autonomía para avanzar.

Al cerrar este bloque, el siguiente paso fue [Bloque 5 — Generics](BLOQUE_5_GENERICS_CONTEXT.md), desde el Ejercicio 1. Para el punto de continuación actual, consultar [Progreso TypeScript](PROGRESO_TYPESCRIPT.md).

## Notas para el LLM

- No dar la solución completa de un ejercicio salvo que el usuario diga explícitamente "dame la respuesta".
- Dar pistas progresivas cuando haya errores.
- Cuando un ejercicio sea correcto, añadir explicación y complejidad temporal y espacial.
- Incrementar progresivamente la dificultad.
- Priorizar conocimientos útiles para un desarrollador junior y para entrevistas.
- No introducir conceptos avanzados antes de que los fundamentos anteriores estén asentados.
- Los primeros ejercicios pueden ser sencillos para aprender la sintaxis de `interface`, pero deben evolucionar pronto hacia interfaces relacionadas, extensión, composición, diferencias prácticas entre `interface` y `type` y modelado de datos de aplicaciones reales.
- Evitar ejercicios demasiado simples o repetitivos, como crear una `interface User` y devolver el nombre, si no introducen nada nuevo.
- Reutilizar arrays, `reduce`, callbacks cuando tenga sentido, unions, literal types, narrowing y discriminated unions sin hacer cada ejercicio excesivamente complejo.
- Seguir reforzando los callbacks tipados y el hábito de escribir tipos de retorno explícitos.
- Presentar primero el nombre del archivo y después el enunciado listo para copiar y pegar, sin adelantar `type`, `interface`, firmas ni implementación que deba resolver el alumno.
