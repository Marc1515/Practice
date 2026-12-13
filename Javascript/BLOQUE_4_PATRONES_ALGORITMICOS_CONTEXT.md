# JavaScript — Bloque 4: Patrones algorítmicos

## Propósito

Este documento resume lo trabajado en `04-patrones-algoritmicos` para que un LLM pueda retomar el bloque sin releer todos los ejercicios. Diferencia conceptos practicados, incidencias del código guardado y contenido pendiente. Para conocer qué bloque se trabaja ahora, leer primero [PROGRESO_JAVASCRIPT.md](PROGRESO_JAVASCRIPT.md).

## Estado actual

- Fecha de revisión: **2026-09-15**.
- Fuente: los cinco archivos del Bloque 4 incluidos en `Javascript(3).zip`.
- Ejercicios presentes: **5**, numerados del `01` al `05`.
- Último ejercicio: `05-count-unique-values.js`.
- Estado: **en pausa voluntaria; no completado**.
- Marc disfruta aprendiendo patrones distintos, pero ha decidido pasar al **Bloque 5 — Recursión y estructuras** y volver a este más adelante.
- Próximo número disponible al retomar este bloque: **06**.
- Hay una incidencia pendiente en el retorno del ejercicio 01. No contar cinco archivos como cinco soluciones plenamente validadas.

No se necesita terminar todos los patrones de este bloque para comenzar recursión elemental. No generar nuevos ejercicios hasta que Marc los solicite.

---

## Actualización de continuidad (13-12-2026)

Este documento describe el bloque original y conserva sus incidencias y punto de retorno. La práctica posterior de LeetCode incluye Sliding Window fija y variable, complement lookup, punteros de lectura/escritura, Binary Search y Stack; consultar [registro de LeetCode](../Leetcode/README.md) antes de repetirlos como conceptos nuevos. El Bloque 4 sigue pausado tras el ejercicio 05; no se han añadido ejercicios aquí.

## 1. Cambio de enfoque respecto a los bloques anteriores

La base previa incluye bucles, arrays, objetos de frecuencias, métodos, agrupaciones e índices para evitar búsquedas repetidas. Aquí se empieza a reconocer un **patrón reutilizable** y las condiciones que permiten aplicarlo.

Preguntas centrales:

- ¿Importan las cantidades de cada valor, además de su presencia?
- ¿Qué información necesito guardar para evitar búsquedas repetidas?
- ¿El array está ordenado? ¿Qué permite deducir ese orden?
- ¿Qué representan mis índices y por qué debe avanzar cada uno?
- ¿Cuándo termina el recorrido sin salir de los límites?

Los patrones realmente introducidos son **Frequency Counter** y dos formas básicas de recorrer con **Two Pointers**. No atribuir al estudiante conocimiento de los demás por el título del bloque.

## 2. Frequency Counter: contar y consumir

Practicado en los ejercicios 01, 02 y 03.

La estructura utilizada es un objeto local que asocia cada valor con su número de apariciones. Una fase construye las frecuencias; otra comprueba y consume las apariciones necesarias.

Ideas ya presentes en el código:

- Descartar longitudes diferentes mediante un retorno temprano.
- Inicializar una frecuencia al encontrar una clave por primera vez.
- Incrementar al encontrar repeticiones.
- Detectar una clave ausente o una frecuencia agotada.
- Disminuir la frecuencia cuando se utiliza una aparición.
- Recorrer cada entrada una sola vez, sin ordenar ni usar bucles anidados.

**Presencia no equivale a frecuencia:** que un valor exista no demuestra que queden suficientes apariciones para satisfacer la segunda entrada.

En estos contadores, `!frequency[key]` detecta tanto `undefined` como `0`. Es útil porque ambos significan que no hay una aparición disponible. No generalizar que cualquier valor falsy significa siempre «clave inexistente».

Con longitudes iguales y una aparición consumida por cada elemento, consumir toda la segunda entrada sin fallar implica que se han usado todas las apariciones disponibles. Es una propiedad del algoritmo; el tipo del valor devuelto también debe cumplir el enunciado.

## 3. Anagramas

`02-valid-anagram.js` aplica el mismo patrón a caracteres.

- Importan caracteres y cantidades, no posiciones.
- La comparación es sensible a mayúsculas.
- No se normalizan espacios, signos ni acentos: cuentan como parte de la entrada.
- Dos strings vacíos producen `true`.

La implementación recorre strings por índice. No asumir que se ha estudiado Unicode avanzado ni equivalencia de caracteres visuales; los ejemplos son de caracteres sencillos.

## 4. Comparación de frecuencias tras una transformación

`03-same-squared-frequency.js` cuenta los valores del segundo array y consume una aparición por cada cuadrado calculado a partir del primero.

Lo nuevo es decidir **qué valor buscar**, no solo comparar directamente el elemento original. Se mantiene la comprobación de multiplicidad.

Al reforzar el patrón, puede comprobarse qué sucede cuando diferentes valores del primer array comparten cuadrado, por ejemplo un positivo y su negativo. La implementación guardada consume apariciones por cada elemento, en lugar de asumir una correspondencia única entre valor original y cuadrado. Esto es una propiedad del código revisado, no evidencia de que el estudiante ya haya razonado ese caso por sí solo.

## 5. Two Pointers desde extremos

`04-sum-zero.js` utiliza un array de enteros ordenado de menor a mayor.

Se ha practicado:

- Un índice empieza al principio y otro al final.
- Se evalúa la suma de ambos valores.
- El orden permite decidir qué extremo mover para buscar una suma menor o mayor.
- La condición `left < right` mantiene posiciones distintas y termina cuando ya no queda una pareja candidata.
- Si encuentra una pareja, termina temprano; si no existe, devuelve `null`.

El orden de entrada es una **precondición**: no es correcto trasladar la misma regla de movimiento a un array arbitrariamente desordenado. El ejercicio recibe el array ya ordenado; no incluye el coste de ordenarlo.

El array de resultado contiene como máximo dos valores. Crear un array no implica por sí solo O(n) de espacio: aquí su tamaño está acotado por una constante.

## 6. Dos índices adyacentes que avanzan juntos

`05-count-unique-values.js` compara vecinos en un array ordenado sin modificarlo, sin `Set` y sin crear otro array.

Ideas practicadas:

- Los valores repetidos quedan juntos gracias al orden.
- Cada cambio entre vecinos indica el comienzo de un valor distinto.
- Los índices empiezan en posiciones adyacentes y avanzan juntos.
- El límite del recorrido evita que el segundo índice sobrepase el array.
- El contador inicial presupone que hay al menos un elemento; la entrada vacía requiere tratamiento propio.
- Un array de un elemento no necesita entrar en el bucle.

**Diferencia respecto al ejercicio 04:** allí los índices se acercan desde extremos y se mueve uno según la suma; aquí permanecen adyacentes y ambos avanzan. «Two Pointers» no significa que siempre deban empezar en extremos opuestos.

Esta solución es una comparación lineal de vecinos con dos índices. No se ha implementado la variante que compacta valores únicos dentro del array usando un puntero de lectura y otro de escritura. No dar esa variante por aprendida.

En la conversación asociada, Marc necesitó ayuda para elegir la posición y el avance de los índices y después resolvió el caso vacío. También preguntó por un ternario para ese caso; el archivo guardado mantiene el `if`. No registrar una versión con ternario como implementada.

## 7. Índice de ejercicios y verificación

Se ejecutaron los cinco archivos y se comparó su salida con los ejemplos comentados. Esta comprobación no equivale a una prueba exhaustiva de todas las entradas posibles.

| # | Archivo | Concepto principal | Resultado de la revisión |
|---|---|---|---|
| 01 | `01-same-frequency.js` | Frecuencias de números: construir y consumir | Incidencia: devuelve un objeto en los casos positivos; el enunciado pide booleano |
| 02 | `02-valid-anagram.js` | Frecuencias de caracteres | Coincide con los 5 ejemplos guardados |
| 03 | `03-same-squared-frequency.js` | Buscar cuadrados conservando multiplicidades | Coincide con los 5 ejemplos guardados |
| 04 | `04-sum-zero.js` | Punteros desde extremos sobre entrada ordenada | Coincide con los 5 ejemplos guardados |
| 05 | `05-count-unique-values.js` | Comparación de vecinos, contador y entrada vacía | Coincide con los 5 ejemplos guardados |

### Incidencia que debe conservarse como pendiente

En el ejercicio 01, el caso de arrays equivalentes imprime un objeto con frecuencias agotadas y el caso de arrays vacíos imprime `{}`. Los ejemplos esperan `true`. Los otros dos ejemplos, negativos, sí producen `false`.

Pista apropiada al revisarlo con Marc: **«¿El tipo de dato que devuelve tu función coincide con el que exige el enunciado?»**

No corregir su código ni entregar la solución completa sin petición explícita. Esta actualización solo documenta la incidencia y conserva todos los `.js` originales.

## 8. Time & Space Complexity

Para entradas de tamaño variable, suponiendo accesos promedio O(1) a las propiedades del objeto:

| Ejercicio | Time Complexity, peor caso | Space Complexity | Motivo |
|---|---|---|---|
| 01 | O(n + m) | O(k) | Dos recorridos consecutivos y una entrada por valor distinto del primer array |
| 02 | O(n + m) | O(k) | Dos recorridos consecutivos y una entrada por carácter distinto del primer string |
| 03 | O(n + m) | O(k) | Dos recorridos consecutivos y una entrada por valor distinto del segundo array |
| 04 | O(n) | O(1) | Los punteros reducen el intervalo; el resultado tiene como máximo dos valores |
| 05 | O(n) | O(1) | Recorrido de vecinos con un número fijo de índices y contadores |

`n` y `m` son las longitudes de las dos entradas cuando las hay; `k` es el número de claves distintas almacenadas. En los ejercicios 01–03, longitudes distintas se rechazan en O(1); cuando coinciden, O(n + m) puede simplificarse a O(n). Su espacio puede expresarse como O(n) en el peor caso de valores todos distintos.

Puntos para reforzar:

- Dos bucles consecutivos no implican O(n²).
- Dos índices dentro de un único recorrido no implican dos bucles anidados.
- Un retorno temprano puede mejorar un caso concreto sin cambiar el peor caso.
- La memoria depende del crecimiento de las estructuras, no del número de nombres de variables.
- Las implementaciones revisadas no modifican las entradas; sí actualizan objetos locales y, en el 04, el pequeño array de salida.

Estas complejidades se documentan a partir del código revisado. Los cinco archivos no incluyen todavía comentarios finales de explicación y complejidad; no suponer que Marc las ha redactado o explicado de forma autónoma.

## 9. Qué reforzar al retomar

1. Revisar el contrato de retorno del ejercicio 01 con una pista breve.
2. Preguntar qué representa cada puntero y por qué se mueve en el ejercicio 04 o 05.
3. Consolidar límites y casos vacíos sin exigir un refactor como condición para avanzar.
4. Proponer el ejercicio **06** adaptado a su respuesta: una variación sencilla de punteros si aún hay dudas, o introducir sliding window de tamaño fijo si se siente preparado.

El repaso debe ser breve y proporcionado; no repetir automáticamente los cinco ejercicios ni marcar el bloque como completado.

## 10. Contenido pendiente de introducir

- Sliding window de tamaño fijo y, más adelante, variable.
- Complement lookup aplicado a Two Sum optimizado.
- Punteros de lectura/escritura y otras variantes.
- Binary search y reducción del espacio de búsqueda.
- Combinación y elección autónoma de patrones.
- Pilas y colas como estructuras explícitas, previstas también en el Bloque 5.

Si se estudian pilas o colas en el Bloque 5, consultar su progreso antes de proponerlas aquí como nuevas. Recursión, árboles, backtracking, grafos y programación dinámica no se consideran aprendidos por este bloque.

## 11. Reglas pedagógicas y formato

- No dar soluciones completas salvo petición explícita equivalente a **«dame la respuesta»**.
- Si hay bloqueo, ofrecer pistas progresivas: significado del estado → ejemplo pequeño → condición de avance o parada.
- Revisar el intento antes de subir dificultad. No confundir una duda con falta de toda la base previa.
- Tras una solución correcta, dar directamente explicación, **Time Complexity** y **Space Complexity** en inglés, listas para copiar como comentario; no esperar a que Marc las explique primero.
- Dar primero el nombre del archivo. Después, código con enunciado comentado arriba, función sin resolver, llamadas `console.log` y resultados esperados comentados abajo.
- Especificar precondiciones, restricciones y tipo de retorno; evitar pistas que revelen la implementación en la plantilla inicial.
- Introducir una idea nueva cada vez y evitar saltos bruscos de dificultad.

## 12. Prompt breve para retomar este bloque

```text
Lee PROGRESO_JAVASCRIPT.md y BLOQUE_4_PATRONES_ALGORITMICOS_CONTEXT.md.
Quiero retomar el Bloque 4, pausado tras cinco ejercicios guardados.
He practicado frequency counters y dos variantes básicas de two pointers.
Hay una revisión pendiente del tipo de retorno en 01-same-frequency.js: ayúdame con pistas, sin corregirlo por mí.
El próximo ejercicio nuevo será el 06; no presupongas que ya conozco sliding window ni binary search.
Consulta el progreso del Bloque 5 si hay conceptos de estructuras compartidos.
No me des soluciones salvo petición explícita.
Tras una solución correcta, dame explicación y Time/Space Complexity en inglés listas para copiar.
Entrega cada ejercicio con nombre de archivo primero, enunciado comentado, función sin resolver, pruebas y resultados esperados comentados.
```
