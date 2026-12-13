# Bloque 6 — Utility Types y modelado

## Objetivo

Derivar tipos a partir de modelos existentes y aplicarlos a DTOs, formularios y configuraciones.

## Conceptos

- Partial
- Required
- Pick
- Omit
- Readonly
- Record
- modelado de DTOs
- formularios
- objetos de configuración
- composición de Utility Types para propiedades editables y perfiles públicos
- diferencia entre contratos de TypeScript y objetos reales de JavaScript
- structural typing y excess property checking
- actualizaciones inmutables, copias superficiales y orden del spread
- valores predeterminados con `??` y diferencias respecto a `||`
- `map()` para transformar datos y `reduce()` para acumular estadísticas
- acceso dinámico a propiedades con claves de una literal union
- separación de DTOs de entrada, respuestas públicas y datos privados

## Ejercicios completados

Estado: COMPLETADO. 12 ejercicios realizados.

Último ejercicio completado: Ejercicio 12 — `buildTeamUpdateReport`.

Los 12 ejercicios completados en las sesiones están disponibles físicamente en [06-tipos-utilitarios-y-modelado](06-tipos-utilitarios-y-modelado/). Se han verificado sus nombres, tipos e implementaciones; no hay ejercicios pendientes de guardar en esta copia del proyecto.

- [x] Ejercicio 1 — [updateUser](06-tipos-utilitarios-y-modelado/01-update-user.ts): `Partial<User>` para cambios opcionales y actualización inmutable con `{ ...user, ...changes }`.
- [x] Ejercicio 2 — [getUserPreview](06-tipos-utilitarios-y-modelado/02-get-user-preview.ts): `Pick` de `id`, `name` y `email`, construcción explícita del objeto reducido y distinción entre seleccionar propiedades en el tipo y en los datos reales.
- [x] Ejercicio 3 — [createUser](06-tipos-utilitarios-y-modelado/03-create-user.ts): `Omit<User, "id" | "createdAt">` para la entrada; asignación de `id` y `createdAt` después del spread. La implementación actual fija `id: 1` y crea la fecha con `new Date()`; no implementa generación de identificadores únicos.
- [x] Ejercicio 4 — [updateUserProfile](06-tipos-utilitarios-y-modelado/04-update-user-profile.ts): `Partial<Omit<User, "id" | "createdAt">>`, copia inmutable y restauración explícita de `id` y `createdAt` después de aplicar los cambios para conservar sus valores originales.
- [x] Ejercicio 5 — [updateProductStock](06-tipos-utilitarios-y-modelado/05-update-product-stock.ts): parámetro `Readonly<Product>`, retorno de un nuevo `Product` con el stock actualizado y diferencia entre solo lectura en TypeScript e inmutabilidad en ejecución.
- [x] Ejercicio 6 — [getDepartmentSalaries](06-tipos-utilitarios-y-modelado/06-get-department-salaries.ts): `Record<Department, number>`, inicialización de `development`, `design` y `marketing`, `reduce()` y suma mediante `acc[employee.department] += employee.salary`.
- [x] Ejercicio 7 — [getDepartmentReport](06-tipos-utilitarios-y-modelado/07-get-department-report.ts): `Record<Department, DepartmentStats>`, contador, salario total y promedio actualizados dentro de `reduce()`. Los departamentos sin empleados conservan sus tres estadísticas a cero.
- [x] Ejercicio 8 — [completeAppConfig](06-tipos-utilitarios-y-modelado/08-complete-app-config.ts): `Required<AppConfig>`, copia de la configuración y defaults para `theme`, `notifications` y `maxRetries` mediante `??`, conservando valores válidos como `false` y `0`.
- [x] Ejercicio 9 — [createPublicUser](06-tipos-utilitarios-y-modelado/09-create-public-user.ts): `Required<Omit<User, "email" | "passwordHash">>`, selección explícita de propiedades públicas y `bio` con valor predeterminado. La exclusión efectiva de información privada depende del objeto construido, no de `Omit`.
- [x] Ejercicio 10 — [updateUserSettings](06-tipos-utilitarios-y-modelado/10-update-user-settings.ts): `Partial<Pick<UserSettings, "theme" | "notifications">>` para cambios permitidos y `Readonly<UserSettings>` como parámetro y retorno. Crea un objeto nuevo mediante spread; el contrato excluye cambios de `userId` y `language`, pero no filtra propiedades extra en ejecución.
- [x] Ejercicio 11 — [processUserUpdate](06-tipos-utilitarios-y-modelado/11-process-user-update.ts): composición de `Partial`, `Pick`, `Required`, `Omit` y `Readonly` para DTOs. Devuelve `request` con `userId` y los cambios recibidos, y `response` con el perfil público actualizado. Usa la prioridad `changes.bio ?? user.bio ?? "No biography available"` y construye la respuesta explícitamente sin email ni hash de contraseña.
- [x] Ejercicio 12 — [buildTeamUpdateReport](06-tipos-utilitarios-y-modelado/12-build-team-update-report.ts): integración de los seis Utility Types. Usa `map()` para construir perfiles públicos nuevos, actualizar el usuario objetivo y completar `bio`; usa `reduce()` sobre esos perfiles para obtener `Record<Role, number>` mediante `acc[user.role]++`. Devuelve `users`, `roleCounts` y `updatedUserId`, que permanece en `null` si no se encuentra el usuario.

## Conceptos dominados

Conceptos consolidados durante el bloque:

- derivar contratos de tipos existentes con `Partial`, `Pick`, `Omit`, `Required`, `Readonly` y `Record`
- combinar Utility Types para expresar cambios parciales, propiedades editables y salidas públicas completas
- distinguir el sistema de tipos de los datos que existen en tiempo de ejecución
- seleccionar explícitamente propiedades públicas para no copiar información privada
- establecer defaults con `??` sin sustituir `false`, `0` o strings vacíos válidos
- ordenar los spreads y las asignaciones para conservar propiedades protegidas y valores normalizados
- crear nuevos objetos sin modificar los originales y reconocer el alcance superficial de `Readonly`
- modelar DTOs separando la solicitud de actualización y el perfil público de respuesta
- acumular estadísticas con `Record` y acceso dinámico, devolviendo el propio acumulador
- separar transformación con `map()` y estadísticas con `reduce()` y analizar el coste de cada fase

El bloque evolucionó desde un Utility Type por ejercicio hasta un informe que combina los seis. Las dudas sobre tipos frente a datos reales, defaults y acumuladores se resolvieron durante la práctica; el cierre no elimina la recomendación anterior de seguir reforzando firmas genéricas complejas de forma gradual.

## Utility Types y datos en ejecución

| Utility Type | Papel practicado |
|---|---|
| `Partial<T>` | Permitir omitir propiedades en un objeto de cambios. |
| `Pick<T, K>` | Describir un tipo con las propiedades seleccionadas. |
| `Omit<T, K>` | Describir un tipo sin las propiedades indicadas. |
| `Required<T>` | Exigir las propiedades antes opcionales; la función debe proporcionar sus valores. |
| `Readonly<T>` | Impedir reasignar las propiedades de primer nivel a través de ese tipo. |
| `Record<K, V>` | Describir valores `V` para las claves `K`; en los ejercicios se usan conjuntos fijos de departamentos o roles. |

Estos tipos no transforman objetos en ejecución. `Pick` y `Omit` no eliminan datos, `Required` no rellena defaults, `Record` no inicializa contadores y `Readonly` no congela un objeto. Esas acciones dependen de la implementación de JavaScript.

TypeScript utiliza structural typing: un objeto con propiedades adicionales puede ser compatible con un contrato más reducido. Los literales de objeto nuevos reciben comprobaciones de propiedades sobrantes (excess property checking), pero eso no convierte el contrato en un filtro en ejecución. Un spread de un usuario completo puede copiar email y contraseña aunque el retorno se anote como público; los ejercicios 2, 9, 11 y 12 construyen expresamente las propiedades de salida.

En el ejercicio 10, los cambios permitidos están limitados por el tipo, mientras que la implementación copia `...changes` sin seleccionar campos. No atribuirle un filtrado de propiedades ajenas al contrato que no realiza. En el ejercicio 11, `request.changes` conserva el objeto recibido; la selección de propiedades públicas se realiza en `response`.

## Defaults, copias y prioridad de valores

`valor ?? alternativa` utiliza la alternativa solo si el valor es `null` o `undefined`. `||` también la utiliza ante valores falsy como `false`, `0` o `""`. Por eso `??` resulta adecuado para las notificaciones, los reintentos y la biografía de estos ejercicios.

En una cadena como `changes.bio ?? user.bio ?? "No biography available"`, se prioriza el cambio recibido, después el valor original y finalmente el default. Una biografía vacía se conserva porque no es `null` ni `undefined`.

En un objeto, la última asignación de una propiedad prevalece. El ejercicio 8 coloca los campos normalizados después de `...config`; invertir ese orden permitiría que el spread sobrescribiese los defaults. Los ejercicios 3 y 4 colocan las propiedades generadas o protegidas después de los spreads correspondientes.

Las copias mediante spread son superficiales. `Readonly<T>` también actúa en el primer nivel y no aplica congelación en ejecución. En el ejercicio 12, `Readonly<User>[]` describe un array de usuarios con propiedades de solo lectura; no convierte el propio array en un array de solo lectura. La implementación conserva los originales porque crea un nuevo array y nuevos perfiles con `map()`.

## Acumuladores y complejidades

En los ejercicios 6 y 7, las claves del departamento seleccionan directamente el contador o las estadísticas: no hace falta repetir una condición por departamento. El ejercicio 7 actualiza el promedio como `totalSalary / employeeCount` tras incrementar el contador, y deja en cero los departamentos sin empleados.

En el ejercicio 12, `map()` construye `updatedUsers` y después `reduce()` calcula los roles sobre esos usuarios ya actualizados. El acceso `acc[user.role]++` incrementa la clave adecuada. Se devuelve `acc` en cada iteración: actualizar un acumulador creado para el cálculo no supone mutar los usuarios originales ni exige reconstruir un objeto en cada vuelta.

| Ejercicio o fase | Time Complexity | Space Complexity | Motivo |
|---|---|---|---|
| 6 — `getDepartmentSalaries` | O(n) | O(1) | Una pasada y tres departamentos fijos. |
| 7 — `getDepartmentReport` | O(n) | O(1) | Una pasada y tres objetos de estadísticas de tamaño fijo. |
| 11 — `processUserUpdate` | O(1) | O(1) | Construye un número fijo de propiedades; no recorre una colección. |
| 12 — función completa | O(n) | O(n) | `map()` y `reduce()` realizan dos pasadas lineales; se guardan n perfiles nuevos. |
| 12 — solo el `reduce()` | O(n) | O(1) | Recorre los perfiles y mantiene tres contadores de roles. |

Aquí n representa el número de empleados o usuarios. Los costes constantes se refieren a los modelos de tamaño fijo de los ejercicios. En el informe final, O(n) + O(n) sigue siendo O(n); el espacio constante del conteo no elimina el coste O(n) del array de perfiles.

Los arrays vacíos de los ejercicios 6 y 7 conservan los valores iniciales a cero. En el ejercicio 12, una lista vacía produce `users: []`, contadores a cero y `updatedUserId: null`; si el usuario objetivo no existe, se generan igualmente perfiles públicos normalizados sin aplicar los cambios a ningún usuario.

## Dificultades detectadas

Dudas trabajadas y resueltas durante el bloque:

- Utility Types frente a transformación real: se comprendió que los tipos describen contratos, mientras que construir, copiar, completar o excluir propiedades requiere código JavaScript.
- `??` frente a `||`: se aprendió a preservar `false` y `0` y a reservar el default para valores ausentes.
- Prioridad del spread: se colocaron las propiedades normalizadas o protegidas después de los spreads para impedir que quedasen sobrescritas.
- `Omit` y datos privados: se pasó de confiar en el tipo de salida a seleccionar explícitamente sus campos; se comprendió el papel de structural typing y los límites del excess property checking.
- `Readonly` e inmutabilidad: se distinguió la restricción de tipos de una congelación real, y se utilizaron nuevos objetos para conservar los originales.
- Composición de Utility Types: se aprendió a leer combinaciones de dentro hacia fuera, por ejemplo seleccionar propiedades editables con `Pick` y hacerlas opcionales con `Partial`.
- Simplificación de `reduce()`: se actualizaron las propiedades del acumulador y se devolvió el propio `acc`, sin crear un objeto nuevo en cada iteración cuando no era necesario.
- `Record` y acceso dinámico: se sustituyeron condiciones repetitivas por `acc[employee.department]` y `acc[user.role]`, con todas las claves inicializadas.

## Próximo paso

Bloque 6 completado tras 12 ejercicios. Al cerrarlo, el siguiente paso fue [Bloque 7 — TypeScript asíncrono y APIs](BLOQUE_7_TYPESCRIPT_ASINCRONO_Y_APIS_CONTEXT.md), desde el Ejercicio 1. Para el punto de continuación actual, consultar [Progreso TypeScript](PROGRESO_TYPESCRIPT.md).

Los objetivos previstos para esa continuación eran Promises tipadas, `async/await`, tipado de respuestas HTTP, `fetch`, manejo de errores y modelado de respuestas de APIs. El contexto del Bloque 7 distingue el alcance ya trabajado de los contenidos pendientes.

Reforzar gradualmente la lectura de firmas genéricas, la distinción entre `K` y `T[K]`, los arrays `T[K][]` y la conexión de funciones con interfaces de varios parámetros. Partir de contratos pequeños y añadir una dificultad nueva cada vez; el cierre del Bloque 5 no supone dominio completo de todas sus combinaciones.

## Notas para el LLM

- No dar la solución completa de un ejercicio salvo que el usuario diga explícitamente "dame la respuesta".
- Dar pistas progresivas cuando haya errores.
- Cuando un ejercicio sea correcto, proporcionar explicación, Time Complexity y Space Complexity juntas en un único bloque listo para copiar y pegar.
- Incrementar progresivamente la dificultad.
- Priorizar conocimientos útiles para un desarrollador junior/intermedio y para entrevistas.
- No introducir conceptos avanzados antes de que los fundamentos anteriores estén asentados.
- Evitar repetir conceptos ya consolidados sin necesidad; combinarlos progresivamente con los nuevos.
- Mantener el refuerzo gradual de firmas genéricas, callbacks tipados y tipos de retorno explícitos.
- Presentar primero el nombre del archivo y después el enunciado listo para copiar y pegar, sin adelantar los tipos, firmas o implementación que deba resolver el alumno.
