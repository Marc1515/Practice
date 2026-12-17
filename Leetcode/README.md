# LeetCode — Progreso de algoritmos (JavaScript y TypeScript)

## Objetivo y forma de trabajo

Preparación gradual para pruebas técnicas. Resolver primero en JavaScript y después en TypeScript, priorizando comprensión del patrón, casos límite, legibilidad y complejidad. No entregar soluciones completas salvo petición explícita (`dame la respuesta`). Revisar cada intento con pistas progresivas; al completar, añadir explicación en inglés y Time/Space Complexity en un único comentario `/** ... */` copiable.

## Estructura del repositorio (17-12-2026)

- `01-easy/<id>-<slug>/solution.js` y `solution.ts`.
- `02-medium/<id>-<slug>/solution.js` y `solution.ts`.
- Identificadores originales de LeetCode, con ceros iniciales cuando corresponde.
- El repositorio contiene 70 archivos de solución (35 problemas, JS y TS). Las soluciones se han revisado en conversación; la presencia de archivos no demuestra que todos se hayan ejecutado ni que hayan sido aceptados por LeetCode.

## Progreso de ejercicios (orden de estudio)

| Orden | ID | Ejercicio | Patrón | JavaScript | TypeScript | Tiempo | Espacio | Archivos en GitHub |
|---:|---|---|---|---|---|---|---|---|
| 1 | 001 | Two Sum | Map / complementos | Hecho | Hecho | O(n) promedio | O(n) | JS y TS |
| 2 | 020 | Valid Parentheses | Stack (LIFO) | Hecho | Hecho | O(n) | O(n) | JS y TS |
| 3 | 125 | Valid Palindrome | Two Pointers | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 4 | 242 | Valid Anagram | Frequency Map | Hecho | Hecho | O(n) promedio | O(1), alfabeto fijo | JS y TS |
| 5 | 704 | Binary Search | Intervalo left/right/mid | Hecho | Hecho | O(log n) | O(1) | JS y TS |
| 6 | 643 | Maximum Average Subarray I | Sliding Window fijo | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 7 | 009 | Palindrome Number | Inversión aritmética | Hecho | Hecho | O(d), d = dígitos | O(1) | JS y TS |
| 8 | 121 | Best Time to Buy and Sell Stock | Mínimo y beneficio acumulados | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 9 | 217 | Contains Duplicate | Set / early return | Hecho | Hecho | O(n) promedio | O(n) | JS y TS |
| 10 | 206 | Reverse Linked List | Referencias / iteración | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 11 | 876 | Middle of the Linked List | Slow/Fast Pointers | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 12 | 141 | Linked List Cycle | Floyd / identidad de referencias | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 13 | 509 | Fibonacci Number | Recursión / memoización / Bottom-Up | Recursión y memoización | Memoización y Bottom-Up | O(n) iterativo | O(1) iterativo | JS y TS |
| 14 | 070 | Climbing Stairs | Memoización / Bottom-Up | Memoización y Bottom-Up | Memoización hecha; iterativa pendiente | O(n) iterativo | O(1) iterativo | JS y TS |
| 15 | 026 | Remove Duplicates from Sorted Array | Two Pointers / lectura y escritura | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 16 | 283 | Move Zeroes | Two Pointers / in-place | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 17 | 027 | Remove Element | Two Pointers / in-place | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 18 | 169 | Majority Element | Frequency Map / Boyer-Moore (TS) | Hecho | Hecho | O(n) | O(n) Map; O(1) Boyer-Moore | JS y TS |
| 19 | 088 | Merge Sorted Array | Three Pointers / recorrido inverso | Hecho | Hecho | O(n + m) | O(1) | JS y TS |
| 20 | 387 | First Unique Character in a String | Frequency Map / dos recorridos | Hecho | Hecho | O(n) promedio | O(1), alfabeto fijo | JS y TS |
| 21 | 383 | Ransom Note | Frequency Map / consumir | Hecho | Hecho | O(n + m) promedio | O(1), alfabeto fijo | JS y TS |
| 22 | 344 | Reverse String | Two Pointers / swap in-place | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 23 | 014 | Longest Common Prefix | Vertical Scanning | Hecho | Hecho | O(n × (m + 1)) * | O(m), salida | JS y TS |
| 24 | 205 | Isomorphic Strings | Map + Set / correspondencia uno a uno | Hecho | Hecho | O(n) promedio | O(1), ASCII | JS y TS |
| 25 | 392 | Is Subsequence | Two Pointers independientes | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 26 | 028 | Find the Index of the First Occurrence in a String | Brute Force String Matching | Hecho | Hecho | O(n × m) | O(1) | JS y TS |
| 27 | 058 | Length of Last Word | Backward Traversal | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 28 | 151 | Reverse Words in a String (Medium) | Two Pointers / Backward Traversal | Hecho | Hecho | O(n) * | O(n) | JS y TS |
| 29 | 003 | Longest Substring Without Repeating Characters (Medium) | Variable Sliding Window / Set | Hecho | Hecho | O(n) promedio | O(min(n, k)) | JS y TS |
| 30 | 209 | Minimum Size Subarray Sum (Medium) | Variable Sliding Window / suma | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 31 | 1004 | Max Consecutive Ones III (Medium) | Variable Sliding Window / contador | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 32 | 904 | Fruit Into Baskets (Medium) | Variable Sliding Window / Frequency Map | Hecho | Hecho | O(n) promedio | O(1) | JS y TS |
| 33 | 1456 | Maximum Number of Vowels in a Substring of Given Length (Medium) | Fixed Sliding Window | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 34 | 167 | Two Sum II - Input Array Is Sorted (Medium) | Two Pointers | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 35 | 049 | Group Anagrams (Medium) | Sorted keys / Map of arrays | Hecho | Hecho | O(n × (1 + k log(k + 1))) | O(n × (k + 1)) | JS y TS |

**Total: 35 problemas completados en ambos lenguajes (27 Easy y 8 Medium); 70 archivos de solución presentes en GitHub.** Las complejidades corresponden a las variantes trabajadas; no necesariamente a todas las implementaciones guardadas. En #014, n es el número de palabras y m la longitud de la más corta. En #003, k es el tamaño del alfabeto. En #028, n y m son las longitudes de haystack y needle; la cota más precisa es O((n - m + 1) × m) si n ≥ m.

\* En #014 y #151 se supone concatenación eficiente de strings. Si se copia todo el resultado acumulado cada vez, el coste puede ser cuadrático. Las cotas del recorrido y de las comparaciones son independientes de ese supuesto.

## Variantes y repaso — #070 Climbing Stairs y #509 Fibonacci

- JavaScript: memoización con `Map` y Bottom-Up con dos variables, correctos tras revisión lógica.
- TypeScript: memoización con `Map<number, number>` y comprobación `cachedValue !== undefined`, correcta. Bottom-Up TS pendiente; aplazada por decisión del usuario, no es un bloqueo para continuar.
- Casos base: `n = 0` y `n = 1` devuelven 1; la relación es `ways(n - 1) + ways(n - 2)`.
- Memoización: O(n) tiempo promedio y O(n) espacio con caché inicialmente vacía; iterativa: O(n) tiempo, O(1) espacio.
- Fibonacci (#509): recursión simple JS O(2^n) como cota superior y O(n) pila; memoización JS/TS O(n) promedio y O(n) espacio con caché vacía; Bottom-Up optimizado TS O(n) tiempo y O(1) espacio. La variante JS iterativa no figura en el archivo guardado; no registrarla como verificada.

## Hito anterior — #904 Fruit Into Baskets (13-12-2026)

- [JavaScript](02-medium/904-fruit-into-baskets/solution.js) y [TypeScript](02-medium/904-fruit-into-baskets/solution.ts).
- Ventana consecutiva con como máximo dos tipos distintos; Map con frecuencias, no solo presencia.
- Primero se actualiza/elimina la frecuencia del elemento saliente, después se incrementa `left`. El Map nunca tiene más de tres claves.
- La versión TS usa `Map<number, number>`, `const`, `?? 0` al introducir una clave y `!` al recuperar una frecuencia que debe existir por la invariante de la ventana.
- `Map.size > 2` no garantiza por sí solo que una clave concreta exista. La invariante sí: el Map contiene exactamente los tipos presentes y sus frecuencias. El operador `!` solo afecta al sistema de tipos; no valida en ejecución.
- Tiempo O(n) esperado, espacio O(1).

## Últimos ejercicios completados (17-12-2026)

- #1456: distinguió vocales consecutivas de vocales en una ventana de longitud k; corrigió el orden de evaluación y la retirada del carácter saliente.
- #167: identificó Two Pointers sin pistas; reforzó límites, decisiones excluyentes y contrato de retorno TS mediante throw.
- #049: necesitó pistas para generar claves ordenadas, agrupar arrays, distinguir push() de su retorno, mutar referencias y convertir iteradores. TS usa Map<string, string[]> y narrowing. En su complejidad n es el número de palabras y k su longitud máxima; se supone ordenación O(k log k) y operaciones Map esperadas constantes aparte del procesamiento de claves.
- Aprobados por revisión lógica, sin ejecución de pruebas ni aceptación externa comprobada.

## Conceptos aprendidos y practicados

- Map, Set, `get() ?? 0`, `get() !== undefined`, genéricos y Type Narrowing.
- Frequency Counter, Two Pointers, Stack, Binary Search, Sliding Window fijo, mínimo/máximo acumulado y operaciones aritméticas con dígitos.
- Linked Lists: referencias a nodos, inversión iterativa, punteros lento/rápido, comparación por identidad y detección de ciclos.
- Recursión: casos base, llamadas pendientes, retorno y Call Stack; memoización con caché compartida, repetición de subproblemas y Bottom-Up con espacio constante.

- Two Pointers: lectura/escritura in-place (#026, #027, #283), merge desde el final (#088), subsecuencias (#392), intercambio (#344).
- Strings: frecuencias, relaciones bidireccionales mediante Map + Set, recorrido vertical, búsqueda por desplazamiento `i + j` con límite `n - m`, recorrido inverso, delimitación y extracción de palabras.
- Boyer-Moore: cancelación de candidatos con mayoría garantizada; si no está garantizada, hace falta verificar el candidato.
- Sliding Window de tamaño fijo (#643) y variable (#003, #209, #1004, #904). Mantener una invariante y distinguir entre ventanas válidas e inválidas.

| Problema | Estado de la ventana | Reducir cuando | Actualizar mejor resultado |
|---|---|---|---|
| #003 | Set de caracteres | Existe el carácter entrante | Después de restaurar validez |
| #209 | Suma de positivos | Suma >= target | Antes de reducir (mínimo) |
| #1004 | Contador de ceros | Ceros > k | Después de restaurar validez |
| #904 | Map de frecuencias | Tipos distintos > 2 | Después de restaurar validez |

## Objetivos de consolidación

- Razonar primero qué representa cada variable y qué condición mantiene válida la ventana.
- Trazar casos pequeños antes de programar; comprobar extremos, `>=` frente a `>`, y longitud inclusiva `right - left + 1`.
- Procesar el elemento que sale antes de mover el puntero. Revisar qué operaciones pertenecen a cada condición.
- Reforzar autonomía: resolver problemas sin conocer necesariamente el patrón; realizar repasos espaciados de ejercicios previos sin mostrar sus soluciones.
- En #904 se implementó la mayor parte del algoritmo de forma autónoma tras discutir el razonamiento inicial. Seguir consolidando Sliding Window antes de introducir técnicas más avanzadas.

## Repaso futuro — Recursividad (PAUSADO, no consolidado)

El 29-11-2026 el alumno explicó que resolvió parte de Climbing Stairs más por memoria que por razonamiento. Pudo seguir la caché y los retornos con ayuda paso a paso y predijo correctamente un countdown con logs antes y después. Sin embargo, en ejercicios con variables locales adicionales confundió el valor local con el resultado devuelto por la llamada anterior. Solicitó dejar el tema para el futuro y cambiar de patrón.

Al retomar, reforzar:

- Cada llamada tiene sus propios parámetros y variables locales; el Map externo se comparte.
- Orden de ejecución: primero la llamada izquierda, luego la derecha; la suma espera los dos retornos.
- Propagación de `return` durante el unwinding y diferencia entre argumento, variable local y valor devuelto.
- Casos base, orden de logs y trazas pequeñas sin ejecutar, empezando por una sola llamada recursiva y sin caché.
- Solo pasar a recursión ramificada y árboles cuando pueda explicar y predecir resultados sin depender de memorizar la plantilla.

Último mini ejercicio pendiente: `calculate(n)` con caso base `return 1`, `value = n * 2` y `result = value + calculate(n - 1)`; se confundió en los retornos de n=2 y n=3. No exigir terminarlo ahora ni proporcionar la solución sin petición expresa.

## Ruta de continuación

**Ejercicio 36 — por seleccionar.** Consolidar agrupación mediante Map, claves comunes, referencias, mutación frente a reasignación y retorno de métodos. Mantener dificultad similar, sin adelantar el patrón; primero JS y después TS. No introducir todavía la variante de 26 frecuencias de #049. Reforzar límites y orden de operaciones. Recursividad, árboles y variante Bottom-Up TS de #070 siguen aplazados.

## Reglas al continuar

1. No repetir ejercicios completados sin motivo pedagógico ni forzar el repaso pausado.
2. Pedir primero solución JavaScript; después TypeScript, evaluando inferencia de tipos y claridad.
3. Subir dificultad progresivamente; no confundir código correcto con dominio autónomo de un patrón.
4. Documentar al terminar con Explanation, Time Complexity y Space Complexity en inglés y con botón de copiar.
5. Actualizar esta tabla y `PROGRESO_PRACTICE.md`; separar siempre progreso conversacional, archivos verificados en GitHub y resultados de ejecución o aceptación en LeetCode.
