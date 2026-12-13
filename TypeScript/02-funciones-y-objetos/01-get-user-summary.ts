/*
Ejercicio 1 — getUserSummary

Crea un type llamado User con estas propiedades:

- name: string
- age: number
- isActive: boolean

Después crea una función llamada getUserSummary que:

- Reciba un objeto de tipo User.
- Devuelva un string.
- Si el usuario está activo, debe devolver:
  "Marc is 34 years old and is active"

- Si el usuario no está activo, debe devolver:
  "Marc is 34 years old and is inactive"

Importante:
- El parámetro de la función debe estar correctamente tipado.
- El tipo de retorno de la función debe ser explícito.
*/

export {};

type User = {
  name: string;
  age: number;
  isActive: boolean;
};

const user1 = {
  name: "Marc",
  age: 34,
  isActive: true,
};

const user2 = {
  name: "Anna",
  age: 28,
  isActive: false,
};

function getUserSummary(user: User): string {
  const { name, age, isActive } = user;

  if (isActive) {
    return `${name} is ${age} years old and is active`;
  }

  return `${name} is ${age} years old and is inactive`;
}

console.log(getUserSummary(user1));
console.log(getUserSummary(user2));

// Resultado esperado:
// Marc is 34 years old and is active
// Anna is 28 years old and is inactive

/*
Explanation:
The User type defines the structure that every user object must follow:
name must be a string, age must be a number, and isActive must be a boolean.

The getUserSummary function receives a parameter of type User and explicitly
returns a string.

Inside the function, object destructuring is used to extract name, age,
and isActive from the user object.

Then, the function checks the isActive boolean.
If it is true, it returns a message saying that the user is active.
Otherwise, it returns a message saying that the user is inactive.

Typing the parameter as User guarantees that the function receives an object
with the expected structure, while ": string" guarantees that the function
must return a string.

Time Complexity: O(1)
The function performs a fixed number of operations regardless of the input.

Space Complexity: O(1)
The function only creates a fixed number of local variables and does not
allocate additional data structures whose size depends on the input.
*/
