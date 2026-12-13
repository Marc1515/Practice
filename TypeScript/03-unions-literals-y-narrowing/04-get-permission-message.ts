/*
Ejercicio 4 — getPermissionMessage

Crea un type llamado Role que solo permita estos valores:

- "admin"
- "editor"
- "viewer"

Crea otro type llamado Status que solo permita:

- "active"
- "inactive"

Después crea una función llamada getPermissionMessage.

La función debe:

- Recibir role de tipo Role.
- Recibir status de tipo Status.
- Devolver siempre un string.

Comportamiento:

Si status es "inactive":
- Devuelve:
  "Access denied"

Si status es "active" y role es "admin":
- Devuelve:
  "Full access"

Si status es "active" y role es "editor":
- Devuelve:
  "Edit access"

Si status es "active" y role es "viewer":
- Devuelve:
  "Read only"

Importante:
- Debes crear tú los dos literal union types.
- Los parámetros deben estar tipados explícitamente.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

type Role = "admin" | "editor" | "viewer";

type Status = "active" | "inactive";

export {};

function getPermissionMessage(role: Role, status: Status): string {
  if (status === "inactive") {
    return "Access denied";
  }

  switch (role) {
    case "admin":
      return "Full access";

    case "editor":
      return "Edit access";

    case "viewer":
      return "Read only";
  }
}

console.log(getPermissionMessage("admin", "active"));
console.log(getPermissionMessage("editor", "active"));
console.log(getPermissionMessage("viewer", "active"));
console.log(getPermissionMessage("admin", "inactive"));

// Resultado esperado:
// Full access
// Edit access
// Read only
// Access denied

/*
Explanation:
The Role type is a literal union type that only allows:

"admin" | "editor" | "viewer"

The Status type is another literal union type that only allows:

"active" | "inactive"

The getPermissionMessage function receives both values and explicitly
returns a string.

The first condition checks whether the status is "inactive".

If it is inactive, the function immediately returns:

"Access denied"

If that condition is false, TypeScript knows that status must be "active",
because Status only has two possible values.

Then, a switch statement checks the user's role:

- "admin" returns "Full access"
- "editor" returns "Edit access"
- "viewer" returns "Read only"

This exercise combines multiple literal union types and shows how conditions
can progressively narrow the possible values.

Time Complexity: O(1)
The function performs a fixed number of checks.

Space Complexity: O(1)
The function does not create any data structure whose size depends on the input.
*/
