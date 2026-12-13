/*
Ejercicio 2 — updateUserStatus

Crea un type llamado User con estas propiedades:

- id: number
- name: string
- isActive: boolean

Después crea una función llamada updateUserStatus que:

- Reciba un objeto de tipo User.
- Reciba un segundo parámetro llamado status de tipo boolean.
- Devuelva un objeto de tipo User.
- El objeto devuelto debe conservar id y name.
- La propiedad isActive debe tener el nuevo valor recibido en status.

Importante:
- No debes modificar directamente el objeto original.
- Debes devolver un nuevo objeto.
- Tanto los parámetros como el retorno deben estar tipados explícitamente.
*/

export {};

type User = {
  id: number;
  name: string;
  isActive: boolean;
};

const user: User = {
  id: 1,
  name: "Marc",
  isActive: false,
};

const updatedUser = updateUserStatus(user, true);

function updateUserStatus(user: User, status: boolean): User {
  const newUser: User = {
    id: user.id,
    name: user.name,
    isActive: status,
  };

  return newUser;
}

console.log(updatedUser);
console.log(user);

// Resultado esperado:
// { id: 1, name: "Marc", isActive: true }
// { id: 1, name: "Marc", isActive: false }

/*
Explanation:
The User type defines the structure that every user object must follow:
id must be a number, name must be a string, and isActive must be a boolean.

The updateUserStatus function receives two parameters:
- user: an object of type User.
- status: a boolean representing the new active status.

The function explicitly returns a User.

Inside the function, a new object called newUser is created.
It copies the id and name from the original user and assigns the new status
to the isActive property.

Because a new object is created instead of changing user.isActive directly,
the original user object remains unchanged.

This follows the principle of immutability, which is especially common in
JavaScript and TypeScript applications such as React.

Time Complexity: O(1)
The function performs a fixed number of operations regardless of the input size.

Space Complexity: O(1)
A new object with a fixed number of properties is created, so the amount of
additional memory does not grow with the input size.
*/
