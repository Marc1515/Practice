/*
Ejercicio 12 — formatAnyValue

Crea una función llamada formatAnyValue que reciba:

- value: any

La función debe devolver value convertido a mayúsculas utilizando
directamente el método .toUpperCase().

Requisitos:
- value debe estar tipado como any.
- Define explícitamente el tipo de retorno como string.
- NO hagas type narrowing.
- NO uses typeof.

Prueba inicialmente únicamente con strings.
*/

function formatAnyValue(value: any): string {
  return value.toUpperCase();
}

console.log(formatAnyValue("hello"));
console.log(formatAnyValue("typescript"));

// Resultado esperado:
// HELLO
// TYPESCRIPT

/*
Explanation:
The function receives a parameter typed as any.

The any type disables most TypeScript type checking for that value.

Because value is any, TypeScript allows us to call:

value.toUpperCase()

without checking first whether value is actually a string.

This is different from unknown.

With unknown, TypeScript forces us to perform type narrowing before
using type-specific methods or properties.

With any, TypeScript trusts us completely.

This makes any flexible, but also dangerous because errors can appear
at runtime instead of being caught during development.

For example:

formatAnyValue(123);

TypeScript may allow it, but the program will fail at runtime because
numbers do not have a toUpperCase() method.

Time Complexity: O(n)
toUpperCase() must process the characters of the string.

Space Complexity: O(n)
A new uppercase string is created.
*/
