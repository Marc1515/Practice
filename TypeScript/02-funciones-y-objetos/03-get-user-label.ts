/*
Ejercicio 3 — getUserLabel

Crea un type llamado User con estas propiedades:

- id: number
- name: string
- role: solo puede ser "admin" o "user"

Después crea una función llamada getUserLabel que:

- Reciba un objeto de tipo User.
- Devuelva un string.
- Si el role es "admin", debe devolver:
  "Marc - Administrator"

- Si el role es "user", debe devolver:
  "Anna - User"

Importante:
- Usa un union type para la propiedad role.
- El parámetro debe estar tipado como User.
- El retorno debe estar tipado explícitamente como string.
- No uses any.
*/

export {};

type User = {
  id: number;
  name: string;
  role: "admin" | "user";
};

const user1: User = {
  id: 1,
  name: "Marc",
  role: "admin",
};

const user2: User = {
  id: 2,
  name: "Anna",
  role: "user",
};

function getUserLabel(user: User): string {
  const { name, role } = user;

  if (role === "admin") {
    return `${name} - Administrator`;
  }

  return `${name} - User`;
}

console.log(getUserLabel(user1));
console.log(getUserLabel(user2));

// Resultado esperado:
// Marc - Administrator
// Anna - User

/*
Explanation:
The User type defines the structure of a user object.

The role property uses a union type:

"admin" | "user"

This means that role can only contain one of those two exact string values.

The getUserLabel function receives a User object and explicitly returns a string.

Inside the function, destructuring is used to extract name and role from the user.

The function checks whether the role is "admin".
If it is, it returns the user's name followed by "Administrator".

If the role is not "admin", TypeScript knows that the only remaining possible
value is "user", because the union type only allows those two values.

This is an example of type narrowing:
TypeScript reduces the possible types or values after a condition has been checked.

Time Complexity: O(1)
The function performs a fixed number of operations regardless of the input size.

Space Complexity: O(1)
The function only uses a fixed number of local variables and does not create
data structures whose size depends on the input.
*/
