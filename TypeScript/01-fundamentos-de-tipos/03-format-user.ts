/*
Ejercicio 3 — formatUser

Crea una función llamada formatUser que reciba un objeto user con:

- name: string
- age: number
- isAdmin: boolean

La función debe devolver un string con este formato:

"Marc (34) - Admin"

Si isAdmin es false:

"Anna (28) - User"

Requisitos:
- Define explícitamente el tipo del objeto user.
- Define explícitamente el tipo de retorno.
- No uses any.
*/

type User = {
  name: string;
  age: number;
  isAdmin: boolean;
};

function formatUser(user: User): string {
  if (!user.isAdmin) {
    return `${user.name} (${user.age}) - User`;
  }

  return `${user.name} (${user.age}) - Admin`;
}

console.log(
  formatUser({
    name: "Marc",
    age: 34,
    isAdmin: true,
  }),
);

console.log(
  formatUser({
    name: "Anna",
    age: 28,
    isAdmin: false,
  }),
);

// Resultado esperado:
// Marc (34) - Admin
// Anna (28) - User

/*
Explanation:
The User type defines the structure that every user object must follow.

It requires:
- name to be a string
- age to be a number
- isAdmin to be a boolean

The formatUser function receives a parameter typed as User and explicitly
returns a string.

If isAdmin is false, the function returns the user information with
the "User" role.

Otherwise, it returns the same information with the "Admin" role.

Using a type alias like User avoids repeating the object structure and
makes the code easier to reuse and maintain.

TypeScript will produce an error if a required property is missing or
has the wrong type.

Time Complexity: O(1)
The function performs a fixed number of operations.

Space Complexity: O(1)
The function does not create any data structure whose size depends
on the input.
*/
