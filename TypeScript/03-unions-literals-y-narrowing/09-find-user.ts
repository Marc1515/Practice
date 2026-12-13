/*
Ejercicio 9 — findUser

Crea un type llamado User con estas propiedades:

- id: number
- name: string
- email: string
- role: "admin" | "user"

Después crea una función llamada findUser.

La función debe:

- Recibir un array de User.
- Recibir un segundo parámetro llamado query.
- query puede ser:
  - number
  - string

La función debe buscar un usuario de forma diferente dependiendo
del tipo de query:

- Si query es number:
  - Debe buscar por id.

- Si query es string:
  - Debe buscar por email.

La función debe devolver:

- El User encontrado.
- undefined si no existe ningún usuario.

Ejemplos:

findUser(users, 2)
→ devuelve el usuario con id 2

findUser(users, "marc@email.com")
→ devuelve el usuario con ese email

findUser(users, 99)
→ undefined

Importante:
- Debes crear tú el type User.
- role debe ser un literal union.
- query debe usar un union type.
- Usa narrowing con typeof para saber cómo buscar.
- El tipo de retorno debe indicar que puede devolver User o undefined.
- No uses any.
*/

export {};

type User = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
};

type Query = number | string;

const users: User[] = [
  {
    id: 1,
    name: "Marc",
    email: "marc@email.com",
    role: "admin",
  },
  {
    id: 2,
    name: "Anna",
    email: "anna@email.com",
    role: "user",
  },
  {
    id: 3,
    name: "John",
    email: "john@email.com",
    role: "user",
  },
];

function findUser(users: User[], query: Query): User | undefined {
  if (typeof query === "number") {
    return users.find((user) => user.id === query);
  }

  return users.find((user) => user.email === query);
}

console.log(findUser(users, 2));
console.log(findUser(users, "marc@email.com"));
console.log(findUser(users, 99));

// Resultado esperado:
// { id: 2, name: "Anna", email: "anna@email.com", role: "user" }
// { id: 1, name: "Marc", email: "marc@email.com", role: "admin" }
// undefined

/*
Explanation:
The User type defines the structure of each user.

The role property uses a literal union:

"admin" | "user"

The Query type is a union:

number | string

This means that findUser can receive either a number or a string
as the search query.

The function receives:
- users: an array of User objects
- query: a number or string

The return type is:

User | undefined

because Array.find() returns the matching element if it exists,
or undefined if no element matches.

The function uses typeof to narrow the query type.

If query is a number, the function searches by user.id.

If query is not a number, TypeScript knows that it must be a string,
so the function searches by user.email.

This demonstrates how narrowing can change the behavior of a function
depending on the type of a union value.

Time Complexity: O(n)
In the worst case, find() may inspect every user in the array.

Space Complexity: O(1)
The function does not create any additional data structure whose size
depends on the number of users.
*/
