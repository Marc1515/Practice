/*
Ejercicio 8 — formatUserStatus

Crea un type llamado UserStatus que solo permita estos tres valores:

- "active"
- "inactive"
- "pending"

Después crea una función llamada formatUserStatus que reciba:

- name: string
- status: UserStatus

La función debe devolver:

Si status es "active":
"Marc is active"

Si status es "inactive":
"Marc is inactive"

Si status es "pending":
"Marc is pending approval"

Requisitos:
- Crea el type UserStatus.
- UserStatus solo debe aceptar los tres strings indicados.
- No uses string como tipo genérico para status.
- Define explícitamente el tipo de retorno.
- No uses any.
*/

type UserStatus = "active" | "inactive" | "pending";

function formatUserStatus(name: string, status: UserStatus): string {
  if (status === "active") {
    return `${name} is ${status}`;
  } else if (status === "inactive") {
    return `${name} is ${status}`;
  } else {
    return `${name} is ${status} approval`;
  }
}

console.log(formatUserStatus("Marc", "active"));
console.log(formatUserStatus("Anna", "inactive"));
console.log(formatUserStatus("John", "pending"));

// Resultado esperado:
// Marc is active
// Anna is inactive
// John is pending approval

/*
Explanation:
The UserStatus type is a union of string literal types:

"active" | "inactive" | "pending"

This means that a variable of type UserStatus can only contain one
of those exact values.

The formatUserStatus function receives:
- name: string
- status: UserStatus

The function checks the current status and returns a different message
depending on its value.

Because UserStatus only has three possible values, after checking
"active" and "inactive", TypeScript knows that the final else branch
can only represent "pending".

This is another example of type narrowing.

Using literal union types is useful when a value must belong to a
small and controlled set of possible options.

For example, this would produce a TypeScript error:

formatUserStatus("Marc", "deleted");

because "deleted" is not part of UserStatus.

Time Complexity: O(1)
The function performs a fixed number of comparisons.

Space Complexity: O(1)
The function does not create any data structure whose size depends
on the input.
*/
