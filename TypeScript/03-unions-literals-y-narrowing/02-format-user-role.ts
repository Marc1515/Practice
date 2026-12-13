/*
Ejercicio 2 — formatUserRole

Crea una función llamada formatUserRole.

La función debe:

- Recibir un parámetro llamado role.
- role solo puede tener uno de estos valores:
  "admin"
  "editor"
  "viewer"

- Devolver siempre un string.

Comportamiento:

Si role es "admin":
- Devuelve:
  "Administrator"

Si role es "editor":
- Devuelve:
  "Content Editor"

Si role es "viewer":
- Devuelve:
  "Read Only"

Importante:
- Usa un literal union type para limitar los valores posibles de role.
- El parámetro debe estar tipado explícitamente.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

export {};

type Role = "admin" | "editor" | "viewer";

function formatUserRole(role: Role): string {
  switch (role) {
    case "admin":
      return "Administrator";
    case "editor":
      return "Content Editor";
    case "viewer":
      return "Read Only";
  }
}

console.log(formatUserRole("admin"));
console.log(formatUserRole("editor"));
console.log(formatUserRole("viewer"));

// Resultado esperado:
// Administrator
// Content Editor
// Read Only

/*
Explanation:
The Role type is a literal union type:

"admin" | "editor" | "viewer"

This means that a value of type Role can only contain one of those
three exact strings.

The formatUserRole function receives a role of type Role and explicitly
returns a string.

A switch statement checks the value of role.

For each possible literal value:
- "admin" returns "Administrator"
- "editor" returns "Content Editor"
- "viewer" returns "Read Only"

Because Role only allows these specific values, TypeScript prevents calls
with unsupported values such as "manager" or "guest".

This is safer than using a generic string because invalid values can be
detected during development.

Time Complexity: O(1)
The number of possible role values is fixed, so the function performs
a constant amount of work.

Space Complexity: O(1)
The function does not create any data structure whose size depends
on the input.
*/
