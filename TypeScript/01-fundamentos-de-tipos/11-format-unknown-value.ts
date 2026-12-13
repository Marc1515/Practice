/*
Ejercicio 11 — formatUnknownValue

Crea una función llamada formatUnknownValue que reciba:

- value: unknown

La función debe:

- Si value es un string:
  devolver "String: <valor>"

- Si value es un number:
  devolver "Number: <valor>"

- Para cualquier otro tipo:
  devolver "Unsupported value"

Requisitos:
- value debe estar tipado como unknown.
- Define explícitamente el tipo de retorno.
- Usa typeof para comprobar el tipo antes de utilizar value.
- No cambies unknown por any.
*/

function formatUnknownValue(value: unknown): string {
  if (typeof value === "number") {
    return `Number: ${value}`;
  } else if (typeof value === "string") {
    return `String: ${value}`;
  } else {
    return `Unsupported value`;
  }
}

console.log(formatUnknownValue("Hello"));
console.log(formatUnknownValue(42));
console.log(formatUnknownValue(true));

// Resultado esperado:
// String: Hello
// Number: 42
// Unsupported value

/*
Explanation:
The function receives a value typed as unknown.

unknown means that the function can receive any type of value, but
TypeScript does not allow us to use that value directly until we check
what type it actually is.

The typeof operator is used to narrow the type.

If value is a number, TypeScript treats it as a number inside that block.

If value is a string, TypeScript treats it as a string inside that block.

Any other type returns "Unsupported value".

unknown is safer than any because it forces us to validate the type
before using the value.

Time Complexity: O(1)
The function performs a fixed number of type checks.

Space Complexity: O(1)
The function does not create any data structure whose size depends
on the input.
*/
