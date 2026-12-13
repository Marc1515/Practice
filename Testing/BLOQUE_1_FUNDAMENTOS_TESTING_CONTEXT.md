# Bloque 1 — Fundamentos de testing

Consultar [PROGRESO_TESTING.md](PROGRESO_TESTING.md) para el estado actual.

## Alcance

Práctica de tests unitarios con Vitest y TypeScript: entradas normales, casos límite, resultados booleanos, arrays, errores y funciones de validación. Los archivos de test se guardan junto a las implementaciones.

En el ejercicio 09, `validatePassword` devuelve un array de mensajes de error. Un resultado válido es un array vacío; los casos inválidos pueden producir uno o varios errores. Los tests guardados utilizan `toHaveLength` para comprobar el número de errores y `toContain` para comprobar cada mensaje. La longitud del array de errores no es la longitud de la contraseña.

## Continuación

Revisar primero los resultados de la suite antes de proponer el ejercicio 10. Dar pistas progresivas, sin proporcionar respuestas completas salvo petición explícita. Distinguir entre tests escritos, revisados y ejecutados.
