# LeetCode — Progreso de algoritmos (JavaScript y TypeScript)

## Objetivo y forma de trabajo

Preparación gradual para pruebas técnicas. Resolver primero en JavaScript y después en TypeScript, priorizando comprensión del patrón, casos límite, legibilidad y complejidad. No entregar soluciones completas salvo petición explícita (`dame la respuesta`). Revisar cada intento con pistas progresivas; al completar, añadir explicación en inglés y Time/Space Complexity en un único comentario `/** ... */` copiable.

## Estructura real del ZIP revisado (29-11-2026)

- `01-easy/<id>-<slug>/solution.js` y `solution.ts`.
- `02-medium/` y `03-hard/` existen pero están vacías.
- Identificadores originales de LeetCode con tres dígitos (`001`, `009`, `070`, `509`).
- El ZIP contiene únicamente las soluciones JS y TS de los cinco primeros ejercicios. Los ejercicios posteriores se revisaron en conversación; no afirmar que sus archivos ya están guardados ni que se ejecutaron o fueron aceptados por LeetCode.

## Progreso de ejercicios (orden de estudio)

| Orden | ID | Ejercicio | Patrón | JavaScript | TypeScript | Tiempo | Espacio | Archivos en ZIP |
|---:|---|---|---|---|---|---|---|---|
| 1 | 001 | Two Sum | Map / complementos | Hecho | Hecho | O(n) promedio | O(n) | JS y TS |
| 2 | 020 | Valid Parentheses | Stack (LIFO) | Hecho | Hecho | O(n) | O(n) | JS y TS |
| 3 | 125 | Valid Palindrome | Two Pointers | Hecho | Hecho | O(n) | O(1) | JS y TS |
| 4 | 242 | Valid Anagram | Frequency Map | Hecho | Hecho | O(n) promedio | O(1), alfabeto fijo | JS y TS |
| 5 | 704 | Binary Search | Intervalo left/right/mid | Hecho | Hecho | O(log n) | O(1) | JS y TS |
| 6 | 643 | Maximum Average Subarray I | Sliding Window fijo | Hecho | Hecho | O(n) | O(1) | No presentes |
| 7 | 009 | Palindrome Number | Inversión aritmética | Hecho | Hecho | O(d), d = dígitos | O(1) | No presentes |
| 8 | 121 | Best Time to Buy and Sell Stock | Mínimo y beneficio acumulados | Hecho | Hecho | O(n) | O(1) | No presentes |
| 9 | 217 | Contains Duplicate | Set / early return | Hecho | Hecho | O(n) promedio | O(n) | No presentes |
| 10 | 206 | Reverse Linked List | Referencias / iteración | Hecho | Hecho | O(n) | O(1) | No presentes |
| 11 | 876 | Middle of the Linked List | Slow/Fast Pointers | Hecho | Hecho | O(n) | O(1) | No presentes |
| 12 | 141 | Linked List Cycle | Floyd / identidad de referencias | Hecho | Hecho | O(n) | O(1) | No presentes |
| 13 | 509 | Fibonacci Number | Recursión / memoización / Bottom-Up | Recursión y memoización | Memoización y Bottom-Up | O(n) iterativo | O(1) iterativo | No presentes |
| 14 | 070 | Climbing Stairs | Memoización / Bottom-Up | Memoización y Bottom-Up | Memoización hecha; iterativa pendiente | O(n) iterativo | O(1) iterativo | No presentes |

**Total: 14 ejercicios Easy resueltos en conversación, con al menos una solución correcta en JS y TS por problema.** De ellos, 5 tienen ambos archivos en el ZIP (10 archivos); los otros 9 están pendientes de verificar/guardar físicamente. Climbing Stairs conserva una variante iterativa TS pendiente. Las complejidades de la tabla corresponden a las variantes optimizadas trabajadas, no necesariamente a todas las versiones.

## Último ejercicio — #070 Climbing Stairs

- JavaScript: memoización con `Map` y Bottom-Up con dos variables, correctos tras revisión lógica.
- TypeScript: memoización con `Map<number, number>` y comprobación `cachedValue !== undefined`, correcta. Bottom-Up TS pendiente; aplazada por decisión del usuario, no es un bloqueo para continuar.
- Casos base: `n = 0` y `n = 1` devuelven 1; la relación es `ways(n - 1) + ways(n - 2)`.
- Memoización: O(n) tiempo promedio y O(n) espacio con caché inicialmente vacía; iterativa: O(n) tiempo, O(1) espacio.
- Fibonacci (#509): recursión simple JS O(2^n) como cota superior y O(n) pila; memoización JS/TS O(n) promedio y O(n) espacio con caché vacía; Bottom-Up optimizado TS O(n) tiempo y O(1) espacio. No registrar una variante JS iterativa separada como verificada.

## Conceptos aprendidos y practicados

- Map, Set, `get() ?? 0`, `get() !== undefined`, genéricos y Type Narrowing.
- Frequency Counter, Two Pointers, Stack, Binary Search, Sliding Window fijo, mínimo/máximo acumulado y operaciones aritméticas con dígitos.
- Linked Lists: referencias a nodos, inversión iterativa, punteros lento/rápido, comparación por identidad y detección de ciclos.
- Recursión: casos base, llamadas pendientes, retorno y Call Stack; memoización con caché compartida, repetición de subproblemas y Bottom-Up con espacio constante.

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

- Mantener nivel Easy. Continuar con un patrón iterativo diferente, sin recursión obligatoria. Sugerencia no iniciada: #026 Remove Duplicates from Sorted Array (Two Pointers / in-place). El siguiente problema concreto se puede adaptar a la preferencia del alumno.
- Aplazar los árboles recursivos (#104, #226, #100) hasta el repaso futuro; no considerarlos iniciados.
- Mantener la versión Bottom-Up TS de #070 como variante opcional pendiente, no como requisito inmediato.

## Reglas al continuar

1. No repetir ejercicios completados sin motivo pedagógico ni forzar el repaso pausado.
2. Pedir primero solución JavaScript; después TypeScript, evaluando inferencia de tipos y claridad.
3. Subir dificultad progresivamente; no confundir código correcto con dominio autónomo de un patrón.
4. Documentar al terminar con Explanation, Time Complexity y Space Complexity en inglés y con botón de copiar.
5. Actualizar esta tabla y `PROGRESO_PRACTICE.md`; separar siempre progreso conversacional de archivos verificados en ZIP.
