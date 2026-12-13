/*
Ejercicio 3 — formatValue

Crea una función llamada formatValue.

La función debe:

- Recibir un parámetro llamado value.
- value puede ser:
  - string
  - number
  - boolean

- Devolver siempre un string.

Comportamiento:

Si value es string:
- Devuelve el texto en mayúsculas.

Si value es number:
- Devuelve:
  "Number: 42"

Si value es boolean:
- Devuelve:
  "Yes" si es true
  "No" si es false

Importante:
- Usa un union type para el parámetro.
- Usa typeof para hacer narrowing.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

export {};

type Value = number | string | boolean;

function formatValue(value: Value): string {
  switch (typeof value) {
    case "string":
      return value.toUpperCase();
    case "number":
      return `Number: ${value}`;
    case "boolean":
      return value ? "Yes" : "No";
  }
}

console.log(formatValue("hello"));
console.log(formatValue(42));
console.log(formatValue(true));
console.log(formatValue(false));

// Resultado esperado:
// HELLO
// Number: 42
// Yes
// No

/*
Explanation:
The Value type is a union type:

number | string | boolean

This means that a Value can contain any of those three types.

The formatValue function receives a Value and explicitly returns a string.

The switch statement checks typeof value.

TypeScript uses each case to narrow the type:

- In case "string", value is known to be a string, so toUpperCase()
  can be used safely.

- In case "number", value is known to be a number.

- In case "boolean", value is known to be a boolean, so a ternary
  operator is used to return "Yes" or "No".

This demonstrates type narrowing with typeof when a union contains
multiple primitive types.

Time Complexity: O(n)
For a string, toUpperCase() processes all characters, where n is the
length of the string.

For number and boolean values, the complexity is O(1).

Space Complexity: O(n)
For a string, toUpperCase() creates a new string proportional to its length.

For number and boolean values, the extra space is O(1).
*/
