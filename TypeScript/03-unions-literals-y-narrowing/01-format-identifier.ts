/*
Ejercicio 1 — formatIdentifier

Crea una función llamada formatIdentifier.

La función debe:

- Recibir un parámetro llamado identifier.
- identifier puede ser un string O un number.
- Devolver siempre un string.

Comportamiento:

Si identifier es un number:
- Debe devolver:
  "Numeric ID: 123"

Si identifier es un string:
- Debe convertirlo a mayúsculas.
- Debe devolver:
  "Text ID: ABC-123"

Importante:
- Usa un union type para indicar que identifier puede ser string o number.
- Usa typeof para comprobar qué tipo de valor has recibido.
- El tipo de retorno debe estar escrito explícitamente.
- No uses any.
*/

export {};

function formatIdentifier(identifier: number | string): string {
  if (typeof identifier === "number") {
    return `Numeric ID: ${identifier}`;
  }

  return `Text ID: ${identifier.toUpperCase()}`;
}

console.log(formatIdentifier(123));
console.log(formatIdentifier("abc-123"));

// Resultado esperado:
// Numeric ID: 123
// Text ID: ABC-123

/*
Explanation:
The formatIdentifier function receives a parameter called identifier.

The identifier parameter uses a union type:

number | string

This means that the function accepts either a number or a string.

Because identifier can have more than one possible type, the function uses:

typeof identifier === "number"

to check which type was received.

If identifier is a number, TypeScript narrows its type to number and the
function returns:

"Numeric ID: 123"

If the condition is false, TypeScript knows that the only remaining possible
type is string.

At that point, string methods such as toUpperCase() can be used safely.

The function explicitly returns a string.

Time Complexity: O(n)
If identifier is a string, toUpperCase() processes its characters, where n is
the length of the string.

If identifier is a number, the operation is O(1).

Space Complexity: O(n)
For a string input, toUpperCase() creates a new string proportional to the
input length.

For a number input, the extra space is O(1).
*/
