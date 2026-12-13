# JavaScript — Bloque 6: JavaScript asíncrono

## Propósito

Este documento resume el aprendizaje real de Marc en el Bloque 6 para que un LLM pueda continuar desde el punto exacto sin releer toda la conversación. Para conocer el estado global del plan, leer primero [PROGRESO_JAVASCRIPT.md](PROGRESO_JAVASCRIPT.md).

---

## Estado actual

- Fecha de revisión: **2026-09-21**.
- Ejercicios trabajados: **40**, numerados `01–40`.
- Archivos `.js` presentes físicamente en el ZIP para este bloque: **11** (`01–11`).
- Ejercicios `12–40`: trabajados y corregidos en conversación, pero no añadidos físicamente al ZIP actual.
- Estado: **en progreso**.
- Último ejercicio completado: **40 — reusable API request helper**.
- Siguiente ejercicio a generar: **41**.
- Nivel observado en este bloque: Marc ya comprende con soltura básica/intermedia `Promise`, `async/await`, `try/catch`, ejecución secuencial/paralela, combinadores principales de Promises y operaciones HTTP habituales con `fetch`.
- Próximo paso recomendado: continuar con patrones prácticos de APIs y helpers reutilizables, introduciendo nuevos conceptos de uno en uno.

No asumir que los ejercicios `12–40` existen como archivos físicos aunque sí cuentan como práctica completada.

---

# 1. Callbacks — ejercicios 01–11

## Conceptos trabajados

- Callback como función pasada a otra función.
- `setTimeout` para simular operaciones asíncronas.
- Callbacks de éxito y error.
- Transformar datos antes de llamar al callback.
- Early return para detener la función tras un error.
- Diferencia entre `break` y `return`.
- Callbacks anidados y problema de legibilidad.

## Ejercicios

| Nº | Archivo / concepto | Contenido principal |
|---:|---|---|
| 01 | `delayed-greeting.js` | `setTimeout`, callback básico |
| 02 | `delayed-sum.js` | resultado enviado al callback |
| 03 | `check-age.js` | `onSuccess` / `onError` |
| 04 | `process-user.js` | transformación de objeto e `isAdult` |
| 05 | `filter-users.js` | filtrado manual + callback |
| 06 | `find-user.js` | búsqueda, success/error, `break` vs `return` |
| 07 | `process-orders.js` | transformar colección y callback |
| 08 | `process-payment.js` | validación y early return |
| 09 | `load-product.js` | búsqueda + `inStock` |
| 10 | `fetch-user-orders.js` | combinar usuarios y pedidos |
| 11 | `load-user-summary.js` | callbacks anidados |

## Decisión pedagógica

Tras el ejercicio 11, Marc indicó que los callbacks anidados resultaban difíciles de leer. Se decidió no profundizar en callback nesting y pasar a Promises/`async/await`, que son más relevantes para código moderno.

No asumir dominio de callback hell; solo comprensión suficiente para reconocer por qué Promises mejoran la composición.

---

# 2. Promises — ejercicios 12–19

## Conceptos trabajados

- `new Promise((resolve, reject) => {...})`.
- Estado de una Promise: `pending → fulfilled` o `pending → rejected`.
- Solo el primer settlement cuenta.
- `resolve(value)` entrega el valor al siguiente `.then()`.
- `reject(error)` envía el error al `.catch()`.
- Cadena de `.then()`.
- Propagación de errores hasta un `.catch()` final.
- `finally()` se ejecuta independientemente del resultado.

## Regla clave aprendida en cadenas

```text
return value
→ el siguiente .then() recibe ese valor

return Promise
→ el siguiente .then() espera esa Promise y recibe su resolve

sin return
→ el siguiente .then() recibe undefined
```

## Ejercicios

| Nº | Concepto | Contenido principal |
|---:|---|---|
| 12 | `delayedGreetingPromise` | primera Promise y `resolve` |
| 13 | `delayedGreetingWithError` | `reject`, `.catch()` |
| 14 | `findUserPromise` | resolve/reject según búsqueda |
| 15 | `processOrderPromise` | validar stock y devolver resultado |
| 16 | Promise chain | `return Promise` dentro de `.then()` |
| 17 | User order summary | transformar valores entre `.then()` |
| 18 | Error chain | un `.catch()` final captura rejects anteriores |
| 19 | `finally()` | código que siempre se ejecuta |

---

# 3. Async/Await — ejercicios 20–23

## Conceptos trabajados

- Una función `async` devuelve una Promise.
- `await` espera una Promise y obtiene su valor resuelto.
- Si la Promise se rechaza, `await` lanza el error hacia `catch`.
- `try/catch` como forma principal de manejar errores con `async/await`.
- Operaciones dependientes ejecutadas secuencialmente.

## Ejercicios

| Nº | Concepto | Contenido principal |
|---:|---|---|
| 20 | primer `async/await` | esperar una Promise |
| 21 | `try/catch` | manejar rejection con `await` |
| 22 | user → orders | awaits secuenciales dependientes |
| 23 | user summary | dependencias + `reduce` + manejo de errores |

## Nivel observado

Marc comprende `async/await` con mucha más facilidad que callbacks anidados. A partir de este punto es la sintaxis preferida para nuevos ejercicios asíncronos.

---

# 4. Ejecución paralela y combinadores de Promise — ejercicios 24–30

## `Promise.all()`

Practicado en los ejercicios 24, 25 y 30.

Regla:

```text
Todas las Promises deben resolverse.
Si una falla, Promise.all() rechaza.
```

Se practicó array destructuring:

```js
const [profile, settings] = await Promise.all([...]);
```

Marc entiende que se usa cuando las operaciones son **independientes** y pueden ejecutarse en paralelo.

## `Promise.allSettled()`

Ejercicio 26.

Resultado conceptual:

```js
{ status: "fulfilled", value: ... }
{ status: "rejected", reason: ... }
```

Punto importante: un rechazo interno se convierte en información del resultado; `Promise.allSettled()` no rechaza simplemente porque una de las operaciones falle.

## `Promise.race()`

Ejercicios 27 y 28.

Regla:

```text
Gana la primera Promise que termine,
sea resolve o reject.
```

Se practicó el patrón conceptual de timeout.

## `Promise.any()`

Ejercicio 29.

Regla:

```text
Gana la primera Promise que se resuelva correctamente.
Los rejects se ignoran mientras quede alguna posibilidad de éxito.
Si todas fallan, Promise.any() rechaza con AggregateError.
```

## Ejercicio integrador 30

`load-user-dashboard` combinó:

1. una dependencia inicial secuencial (`await user`);
2. dos operaciones posteriores independientes mediante `Promise.all()`;
3. transformación final de datos;
4. `reduce` para `totalSpent`;
5. `try/catch`.

También se trabajó una idea de diseño importante:

> Una función/helper genérico puede devolver el objeto completo y el consumidor selecciona las propiedades que necesita.

---

# 5. Fetch y APIs — ejercicios 31–38

## 31 — Primer `fetch()` real

Conceptos:

- `fetch(url)` devuelve una Promise de `Response`.
- `response.json()` también devuelve una Promise.
- Los errores HTTP como `404` no hacen necesariamente que `fetch()` rechace.
- Por eso se debe comprobar `response.ok`.
- `throw new Error(...)` permite llevar el flujo al `catch`.
- `error.message` extrae el mensaje de un objeto `Error`.

Se seleccionaron propiedades concretas (`id`, `name`, `email`, `city`) antes de imprimir el resultado.

## 32 — Usuario + posts en paralelo

Se combinaron dos `fetch()` independientes mediante `Promise.all()`.

Resultado requerido:

```js
{
  user: {
    id,
    name,
    email
  },
  posts,
  totalPosts: posts.length
}
```

Marc corrigió correctamente la estructura anidada de `user`.

## 33 — `POST`

Se introdujo:

```js
fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(data)
});
```

Conceptos:

- enviar datos a una API;
- `Content-Type: application/json`;
- `JSON.stringify()` convierte un objeto JavaScript a JSON para el body;
- `response.json()` realiza el camino inverso para la respuesta.

## 34 — `PATCH`

Se practicó actualización parcial:

```text
PATCH → enviar solo las propiedades que cambian
```

Ejemplo:

```js
{
  title: newTitle
}
```

## 35 — `DELETE`

Se practicó:

```js
fetch(url, {
  method: "DELETE"
});
```

Puntos aprendidos:

- `fetch(url)` sin configuración hace `GET` por defecto;
- el `try/catch` debe envolver las operaciones que pueden fallar;
- un `DELETE` sin body no necesita `Content-Type`;
- no siempre es necesario llamar a `response.json()`.

## 36 — `PUT`

Se trabajó la diferencia conceptual:

```text
PATCH → actualización parcial
PUT   → reemplazo completo del recurso
```

Para el ejercicio se envió un objeto completo con `id`, `userId`, `title` y `body`.

## 37 — Query parameters y `URLSearchParams`

Se introdujo:

```js
const params = new URLSearchParams({
  userId,
  _limit: limit,
});

const url = `${base}?${params.toString()}`;
```

Marc entiende la separación:

```text
base URL + query string → final URL
```

## 38 — `response.status`

Se introdujo manejo específico de códigos HTTP:

```js
if (response.status === 404) {
  throw new Error("Post not found");
}

if (!response.ok) {
  throw new Error("Failed to load post");
}
```

Punto clave aprendido: el error específico debe comprobarse antes del error genérico porque un `404` también implica `response.ok === false`.

Códigos presentados a nivel introductorio:

- `200` OK
- `201` Created
- `204` No Content
- `400` Bad Request
- `401` Unauthorized
- `403` Forbidden
- `404` Not Found
- `500` Internal Server Error

---

# 6. Helpers reutilizables para APIs — ejercicios 39–40

## 39 — `fetchJson(url)`

Se creó un helper responsable de:

```text
fetch()
→ comprobar response.ok
→ response.json()
→ return data
```

El helper **no usa `try/catch`**; deja que el error se propague al consumidor.

Después `fetchUserWithPosts()` se ocupa únicamente de la lógica de negocio:

- decidir URLs;
- ejecutar peticiones en paralelo;
- combinar datos;
- construir el resultado;
- manejar el error final.

Esto introdujo separación de responsabilidades y reutilización.

## 40 — `requestJson(url, options)`

El helper evolucionó a:

```js
async function requestJson(url, options) {
  const response = await fetch(url, options);
  ...
}
```

Ahora puede recibir la configuración completa de `fetch`, por ejemplo:

```js
{
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(data)
}
```

Marc comprendió que `options` es flexible y que **no todas sus propiedades tienen que existir**.

### Duda conceptual resuelta tras el ejercicio 40

Marc preguntó qué ocurre con `body` para `GET` y `DELETE`.

Puntos aclarados:

- En JavaScript las propiedades de un objeto pueden simplemente omitirse.
- `body` no tiene que existir en todas las peticiones.
- `GET` normalmente no lleva body y `fetch` no permite un body con GET.
- `DELETE` puede admitir body según API/servidor, pero habitualmente se usa sin body.
- `POST`, `PUT` y `PATCH` suelen llevar body cuando envían datos.
- `headers` también es opcional cuando no hace falta describir un body.
- Un helper genérico puede recibir diferentes formas de `options` sin necesidad de obligar a incluir todas las propiedades.

Ejemplos conceptuales:

```js
// GET
{
  method: "GET"
}

// DELETE habitual
{
  method: "DELETE"
}

// POST / PUT / PATCH con JSON
{
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(data)
}
```

También se mencionó que en TypeScript una propiedad opcional puede modelarse explícitamente con `?`, por ejemplo `body?: BodyInit`, pero esto **no se ha practicado todavía como parte del bloque**.

---

# 7. Modelo mental actual de Marc

## Promises

```text
resolve(value)
→ éxito
→ await recibe value / .then() recibe value

reject(error)
→ fallo
→ await lanza error / .catch() lo recibe
```

## Async/Await

```text
try {
  const result = await somePromise();
}
catch (error) {
  // rejection o throw
}
```

## Dependencia vs paralelismo

```text
Si B necesita el resultado de A:
await A
await B

Si A y B son independientes:
await Promise.all([A, B])
```

## Flujo HTTP básico

```text
GET    → leer
POST   → crear
PUT    → reemplazar
PATCH  → actualizar parcialmente
DELETE → eliminar
```

## Flujo JSON

```text
JavaScript object
→ JSON.stringify()
→ request body
→ servidor
→ JSON response
→ response.json()
→ JavaScript value
```

## Helper reutilizable

```text
requestJson()
→ responsabilidad HTTP genérica

función consumidora
→ responsabilidad del caso de uso
```

---

# 8. Time & Space Complexity en código asíncrono

No describir el tiempo de red únicamente con Big-O como si fuera trabajo computacional local. Para estos ejercicios, la complejidad se refiere principalmente al procesamiento local de los datos devueltos/enviados.

Ejemplos:

- Respuesta de tamaño constante: O(1) localmente.
- Array de `n` posts: parsear/recorrer/almacenar puede ser O(n) tiempo y O(n) espacio.
- `Promise.all()` con peticiones de red independientes reduce el **wall-clock waiting time** respecto a hacerlas secuencialmente: aproximadamente espera a la más lenta, aunque esto no cambia por sí solo la notación Big-O del procesamiento de los datos.
- `JSON.stringify()` y `response.json()` dependen del tamaño de los datos procesados.

No afirmar automáticamente que todo `fetch()` es O(1) si la cantidad de datos de respuesta puede crecer.

---

# 9. Qué NO debe asumir un LLM todavía

No se ha practicado de forma suficiente o todavía no se ha introducido:

- `AbortController`;
- cancelar peticiones;
- timeouts reales con abort de `fetch`;
- autenticación / Bearer tokens;
- cookies / `credentials`;
- CORS en profundidad;
- API keys;
- retries y exponential backoff;
- paginación real;
- headers personalizados más allá de `Content-Type`;
- `FormData` / uploads;
- streams;
- `204 No Content` dentro de un helper genérico;
- distinguir automáticamente respuestas JSON vs no JSON;
- clases de error HTTP personalizadas;
- Axios;
- interceptors;
- caching;
- React Query / TanStack Query dentro de este bloque;
- event loop en profundidad (microtasks/macrotasks);
- construir un cliente API completo de producción.

Tampoco asumir que Marc domina todas las sutilezas semánticas de PUT/PATCH entre APIs reales; se ha trabajado la distinción práctica habitual para nivel junior.

---

# 10. Siguiente progresión recomendada

Continuar desde el ejercicio **41**.

La progresión debe seguir siendo práctica y de nivel junior/intermedio inicial. Buenas opciones próximas:

1. mejorar `requestJson` para dar errores más informativos usando `response.status`;
2. tratar respuestas sin JSON, especialmente `204 No Content`;
3. hacer que un helper añada `headers`/`body` solo cuando se necesitan;
4. introducir un wrapper CRUD pequeño;
5. introducir `AbortController` solo después de consolidar el helper;
6. más adelante, explicar event loop a nivel práctico.

No introducir varios conceptos nuevos a la vez.

---

# 11. Reglas para continuar el bloque

1. El siguiente ejercicio es el **41**.
2. Dar primero el nombre del archivo y después el ejercicio listo para copiar/ejecutar.
3. El enunciado debe ir comentado arriba y el expected result comentado abajo.
4. No dar la solución completa salvo que Marc escriba explícitamente **"dame la respuesta"**.
5. Si hay un error, señalar exactamente qué concepto debe corregirse y dejar que Marc lo arregle.
6. Cuando sea correcto, entregar explicación + Time Complexity + Space Complexity en **un único bloque de comentario en inglés**, listo para copiar.
7. Preferir `async/await` para nuevo código salvo que el ejercicio quiera practicar específicamente Promises o callbacks.
8. Mantener ejercicios cercanos a casos reales de APIs y frontend.
9. No repetir literalmente ejercicios ya hechos.
10. Introducir sintaxis nueva brevemente antes de pedir que Marc la use.

---

# 12. Nota sobre URLs pegadas en el chat

Durante estos ejercicios, algunas URLs con template literals aparecen renderizadas de forma extraña por la interfaz del chat, por ejemplo convirtiéndose visualmente en enlaces Markdown. Cuando Marc indique que en Cursor la URL es correcta, no tratar ese renderizado del chat como un error de JavaScript.

---

## Resumen corto para otro LLM

```text
Bloque 6 en progreso. Ejercicios 01–40 trabajados; solo 01–11 están físicamente en el ZIP actual.
Callbacks 01–11: comprendidos a nivel básico; nesting aparcado por legibilidad.
Promises 12–19: resolve/reject, chains, catch, finally.
Async/await 20–23: try/catch y dependencias secuenciales.
Promise combinators 24–30: all, allSettled, race, any; paralelismo vs dependencia.
Fetch/APIs 31–38: GET, POST, PATCH, DELETE, PUT, URLSearchParams, response.ok/status.
Helpers 39–40: fetchJson(url) y requestJson(url, options); errores se propagan al consumidor.
Duda resuelta: options es flexible; body/headers se omiten cuando no se necesitan. GET no lleva body; DELETE normalmente tampoco.
Siguiente ejercicio: 41.
No dar solución completa salvo petición explícita.
```
