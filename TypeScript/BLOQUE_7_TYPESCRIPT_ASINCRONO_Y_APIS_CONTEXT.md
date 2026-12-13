# Bloque 7 — TypeScript asíncrono y APIs

## Objetivo

Tipar operaciones asíncronas y trabajar de forma segura con respuestas de APIs y errores.

Continuación del [Bloque 6 — Utility Types y modelado](BLOQUE_6_TIPOS_UTILITARIOS_Y_MODELADO_CONTEXT.md), cerrado con 12 ejercicios.

## Conceptos

- Promise<T>
- funciones async tipadas
- async/await
- tipado de respuestas HTTP
- fetch
- respuestas de APIs
- arrays de respuestas
- manejo de errores
- unknown en catch
- constructor `new Promise<T>`, `resolve`, `reject` y `setTimeout`
- narrowing de errores mediante `instanceof Error`
- respuestas genéricas con uniones discriminadas y literales booleanos
- diferencia entre una respuesta fallida y una promesa rechazada
- `response.ok`, `response.json()` y datos externos como `unknown`
- validación manual con `typeof`, `in`, comprobaciones de `null` y `Array.isArray()`
- `every()`, introducción a type predicates, `filter()`, `endsWith()` y `map()`
- helpers HTTP genéricos: previstos, todavía pendientes

## Ejercicios completados

Estado: PAUSADO tras completar la fase introductoria. 7 ejercicios completados; la parte avanzada queda pendiente.

Último ejercicio: `fetchUsers` / `getUserEmails`, en [07-fetch-and-validate-users.ts](07-typescript-asincrono-y-apis/07-fetch-and-validate-users.ts).

Los siete ejercicios completados en las sesiones están guardados en [07-typescript-asincrono-y-apis](07-typescript-asincrono-y-apis/). Se han revisado sus implementaciones; no hay discrepancia entre el número de ejercicios completados indicado y los archivos disponibles en esta copia del proyecto.

- [x] Ejercicio 1 — [delayedGreeting](07-typescript-asincrono-y-apis/01-delayed-greeting.ts): `new Promise<string>`, retorno explícito `Promise<string>`, `resolve()` y espera con `setTimeout()`. Se trabajó la diferencia entre la promesa que devuelve la función y el string con el que se resuelve, además de la inferencia del retorno.
- [x] Ejercicio 2 — [delayedGreetingWithError](07-typescript-asincrono-y-apis/02-delayed-greeting-with-error.ts): validación con `trim()`, resolución o rechazo con `Error` y salida del callback mediante `return reject(new Error(...))`. `Promise<string>` describe el valor resuelto, no el tipo del rechazo.
- [x] Ejercicio 3 — [processGreeting](07-typescript-asincrono-y-apis/03-process-greeting.ts): consumo mediante `async/await`, transformación con `toUpperCase()`, `try/catch`, narrowing con `instanceof Error` y retorno en todos los caminos. Se distinguieron `console.log()` y `return`, y se reforzó la inmutabilidad de los strings.
- [x] Ejercicio 4 — [fetchUserById / getUserInfo](07-typescript-asincrono-y-apis/04-fetch-user-by-id.ts): API simulada con `Promise<User>`, búsqueda mediante `find()` y resultado `User | undefined`; resolución con el objeto o rechazo si no existe. La función consumidora separa la obtención de datos de su transformación a texto y gestiona errores.
- [x] Ejercicio 5 — [fetchUserResponse / getUserSummary](07-typescript-asincrono-y-apis/05-typed-api-response.ts): `Promise<ApiResponse<User>>`, interfaz genérica de éxito y variante de fallo discriminadas por `success: true` y `success: false`. La implementación denomina `Successs<T>` a la interfaz de éxito y define `ApiResponse<T> = Successs<T> | Failure`. La ausencia del usuario resuelve con una respuesta fallida; los rechazos inesperados se tratan en `catch`.
- [x] Ejercicio 6 — [fetchApiUser](07-typescript-asincrono-y-apis/06-fetch-api-user.ts): petición HTTP real a `https://jsonplaceholder.typicode.com/users/{id}`, comprobación de `response.ok`, JSON como `unknown` y validación manual de objeto no nulo con `id: number`, `name: string` y `email: string`. Devuelve un objeto nuevo con esas tres propiedades. La URL de la implementación es la referencia, aunque el comentario inicial del archivo menciona otro dominio.
- [x] Ejercicio 7 — [fetchUsers / getUserEmails](07-typescript-asincrono-y-apis/07-fetch-and-validate-users.ts): petición de la lista de usuarios, comprobación HTTP, JSON como `unknown`, `Array.isArray()` y validación de cada elemento con `every()` y el predicate `(item: unknown): item is User`. Si falla alguna comprobación se lanza un error; `map()` construye objetos con solo `id`, `name` y `email`. `getUserEmails` espera el array con `await`, filtra por el sufijo `.${domain}` mediante `endsWith()` y devuelve los emails con `map()`, propagando los errores.

## Conceptos dominados

Conceptos suficientemente practicados en la fase introductoria:

- `Promise<T>` y diferencia entre la promesa y su valor resuelto
- `resolve()`, `reject()` y simulación de esperas con `setTimeout()`
- funciones `async`, `await` y tipos de retorno explícitos
- `try/catch`, errores tratados como `unknown` y narrowing mediante `instanceof Error`
- interfaces para resultados asíncronos y separación entre obtención y transformación de datos
- respuestas genéricas con uniones discriminadas y literales booleanos
- distinción entre un fallo representado en los datos y una promesa rechazada
- `fetch()` básico, `response.ok` y lectura de JSON
- validación manual de objetos y arrays externos antes de utilizarlos
- combinación de `every()`, `filter()` y `map()`, y propagación de errores

Estos avances permiten cerrar por ahora la fase práctica introductoria. No se considera dominado todo el contenido originalmente previsto del bloque. El type predicate se utilizó correctamente en el ejercicio 7, pero su integración en un proceso con garantías estáticas más estrictas todavía requiere refuerzo.

## Conceptos pendientes de refuerzo

- type guards reutilizables
- type predicates aplicados a arrays `unknown[]`
- validación genérica de respuestas HTTP
- helpers HTTP reutilizables y genéricos
- gestión de errores HTTP más avanzada
- integración del tipado asíncrono con aplicaciones reales

Estos contenidos están pendientes, no completados. Se conservan también los refuerzos de bloques anteriores sobre firmas genéricas complejas, callbacks y retornos explícitos.

## Punto técnico del ejercicio 7

La implementación actual valida en ejecución que el JSON sea un array y que cada elemento sea un objeto no nulo con las tres propiedades y tipos requeridos. El callback de `every()` devuelve `false` para un elemento inválido y `true` para uno válido; el resultado se guarda en `allChecked` y el error se lanza fuera del método cuando ese resultado es falso. Un array vacío satisface `every()` y da lugar a una lista vacía.

El predicate `item is User` expresa información para el sistema de tipos, pero no sustituye a las comprobaciones reales de su cuerpo. En las definiciones habituales de TypeScript, `Array.isArray()` estrecha a `any[]`. Aunque aquí se anota el parámetro del callback como `unknown`, no debe darse por consolidado un proceso completo que conserve `unknown[]` y obtenga `User[]` mediante guards reutilizables. Esa mejora está pendiente y no se ha implementado durante esta actualización documental.

`getUserEmails` obtiene los datos con `await fetchUsers()`. El filtro comprueba un sufijo precedido de punto: por ejemplo, `"biz"` selecciona emails terminados en `".biz"`; no es una validación completa de direcciones de correo. La función no captura los errores de `fetchUsers`, por lo que su promesa los propaga al llamador.

## Complejidades practicadas

| Ejercicio | Time Complexity | Space Complexity | Alcance |
|---|---|---|---|
| 1 — `delayedGreeting` | O(n) | O(n) | n es la longitud del nombre; construcción de la cadena. |
| 2 — `delayedGreetingWithError` | O(n) | O(n) | Validación con `trim()` y posible creación del saludo. |
| 3 — `processGreeting` | O(n) | O(n) | Incluye la función de saludo y la nueva cadena de `toUpperCase()`. |
| 4 — `fetchUserById` / `getUserInfo` | O(n + L) | O(1) auxiliar + O(L) de salida | n usuarios buscados con `find()` y L caracteres del mensaje. Con textos acotados, tiempo O(n). |
| 5 — `fetchUserResponse` / `getUserSummary` | O(n + L) | O(1) auxiliar + O(L) de salida | Búsqueda lineal, respuesta de tamaño fijo y mensaje. Con textos acotados, tiempo O(n). |
| 6 — `fetchApiUser` | O(S) | O(S) | S es el tamaño del JSON analizado; validar tres propiedades añade trabajo constante. |
| 7 — `fetchUsers` / `getUserEmails` | O(S + n · L) | O(S + n) | Análisis del JSON, validación y recorridos de n usuarios, incluyendo el coste de comparar sufijos de emails. |

En el ejercicio 7, L representa una cota de las longitudes de texto implicadas en la comparación del sufijo, al menos 1. Si el tamaño de los datos por usuario y esas longitudes están acotados, ambas complejidades se simplifican a O(n). `fetchUsers` por separado procesa O(S + n); las comparaciones de sufijos se añaden en `getUserEmails`.

Las esperas de los temporizadores y la latencia de red no se cuentan como trabajo de CPU en este análisis. El tiempo real transcurrido también depende de esas esperas. No describir una petición HTTP como O(1) si el tamaño del JSON que se procesa puede crecer.

## Dificultades detectadas

Dudas resueltas y evolución durante la práctica:

- Se intentó combinar `throw` con `reject()` dentro de `setTimeout()`. Se corrigió usando `reject(new Error(...))` y `return`: rechazar no detiene por sí solo el callback. Un `throw` en ese callback posterior no queda capturado automáticamente por el constructor de la promesa; no confundirlo con un `throw` dentro de una función `async`, que rechaza la promesa de esa función.
- Se distinguió mostrar un valor con `console.log()` de devolverlo con `return`, y se comprendió que `toUpperCase()` crea una cadena nueva que hay que utilizar o devolver.
- Se aprendió a comprobar `instanceof Error` antes de acceder a `message`, contemplando también valores capturados que no sean instancias de `Error`.
- En el ejercicio 4 se intentó resolver o rechazar la promesa dentro del callback de `find()`. Se separó el predicado de búsqueda de la decisión posterior de `resolve()` o `reject()`.
- En el ejercicio 5 se sustituyó la idea de `success: boolean` por literales `true` y `false` para permitir discriminar correctamente las variantes. También se separó una respuesta de API fallida de un rechazo inesperado.
- Se comprendió que una interfaz no garantiza la forma real de una respuesta HTTP: el JSON se recibe como `unknown` y se comprueba en ejecución.
- En el ejercicio 7 se aclaró por qué `every()` daba `false`: su callback debe devolver un booleano, no limitarse a ejecutar comprobaciones. Se practicó devolver el resultado de validación y lanzar el error fuera del método.
- Se introdujo el type predicate y se reforzó cómo obtener un array desde otra función asíncrona mediante `await`. Queda pendiente consolidar el proceso estático completo con `unknown[]` y guards reutilizables.

El ejercicio 7 resultó considerablemente más difícil que los anteriores y requirió más apoyo. La decisión pedagógica es consolidar lo aprendido mediante aplicaciones reales, sin seguir aumentando inmediatamente la complejidad de ejercicios teóricos ni presentar la parte avanzada como dominada.

## Próximo paso

Bloque 7 PAUSADO voluntariamente tras completar 7 ejercicios de la fase introductoria. La parte avanzada se reserva para el futuro; no pasar automáticamente al Bloque 8.

Punto exacto para retomar: [07-fetch-and-validate-users.ts](07-typescript-asincrono-y-apis/07-fetch-and-validate-users.ts), funciones `fetchUsers` y `getUserEmails`, ya completadas. Revisar brevemente la relación entre `unknown`, `Array.isArray()`, `every()` y el type predicate; reforzar después `unknown[]` y guards reutilizables de forma gradual. Si se reanuda la secuencia, el siguiente número será el Ejercicio 8, todavía sin enunciado, archivo ni solución.

La próxima etapa de aprendizaje está pendiente de decidir. Se está considerando priorizar la aplicación práctica de TypeScript en React y su ecosistema, pero no se ha elegido ni creado una ruta nueva. Consultar [Progreso TypeScript](PROGRESO_TYPESCRIPT.md) para el estado general.

## Notas para el LLM

- No dar la solución completa de un ejercicio salvo que el usuario diga explícitamente "dame la respuesta".
- Dar pistas progresivas cuando haya errores.
- Cuando un ejercicio sea correcto, proporcionar explicación, Time Complexity y Space Complexity juntas en un único bloque listo para copiar y pegar.
- Incrementar progresivamente la dificultad.
- Priorizar conocimientos útiles para un desarrollador junior/intermedio y para entrevistas.
- No introducir conceptos avanzados antes de que los fundamentos anteriores estén asentados.
- Evitar repetir conceptos consolidados sin necesidad y añadir una dificultad nueva cada vez.
- Seguir reforzando gradualmente firmas genéricas, `K`, `T[K]`, `T[K][]`, callbacks tipados y retornos explícitos.
- Revisar los intentos del alumno antes de avanzar.
- Presentar primero el nombre del archivo y después el enunciado con los resultados esperados, sin adelantar tipos, firmas o implementación que deba resolver el alumno.
- No aumentar la dificultad cuando los ejercicios anteriores todavía requieren demasiado apoyo.
- Respetar la pausa: no iniciar el Ejercicio 8, el Bloque 8 ni una ruta de React hasta que se decida la continuación.
