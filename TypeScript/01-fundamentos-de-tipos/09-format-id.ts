/*
Ejercicio 9 — formatId

Crea una función llamada formatId que reciba:

- id: string o number

La función debe devolver:

Si id es un number:
"Numeric ID: 123"

Si id es un string:
"Text ID: ABC-123"

Requisitos:
- id debe aceptar únicamente string o number.
- Define explícitamente el tipo de retorno.
- Usa typeof para comprobar qué tipo de valor has recibido.
- No uses any.
*/

function formatId(id: number | string): string {
  return typeof id === "number" ? `Numeric ID: ${id}` : `Text ID: ${id}`;
}

console.log(formatId(123));
console.log(formatId("ABC-123"));

// Resultado esperado:
// Numeric ID: 123
// Text ID: ABC-123

/*
Explanation:
The function receives an id that can be either:

number | string

This is a union type.

The typeof operator is used to check the runtime type of id:

typeof id === "number"

If the condition is true, TypeScript narrows id to number.

Otherwise, since the only other possible type is string,
TypeScript knows that id must be a string.

A ternary operator is appropriate here because there are only two
simple possible results.

Time Complexity: O(1)
The function performs one type check and returns one string.

Space Complexity: O(1)
The function does not create any data structure whose size depends
on the input.
*/
