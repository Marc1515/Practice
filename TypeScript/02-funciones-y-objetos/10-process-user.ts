/*
Ejercicio 10 — processUser

Crea un type llamado User con estas propiedades:

- id: number
- name: string
- age: number

Después crea una función llamada processUser que:

- Reciba un objeto de tipo User.
- Reciba un segundo parámetro llamado callback.
- El callback debe recibir un User.
- El callback debe devolver un string.
- processUser debe ejecutar el callback pasando el usuario recibido.
- processUser debe devolver el string que devuelve el callback.

Importante:
- Debes crear tú el type User.
- Debes tipar explícitamente el callback.
- El parámetro user debe estar tipado.
- El retorno de processUser debe estar tipado explícitamente.
- No uses any.
*/

export {};

type User = {
  id: number;
  name: string;
  age: number;
};

const user: User = {
  id: 1,
  name: "Marc",
  age: 34,
};

function processUser(user: User, callback: (user: User) => string): string {
  return callback(user);
}

const result = processUser(user, (user: User): string => {
  return `${user.name} is ${user.age} years old`;
});

console.log(result);

// Resultado esperado:
// Marc is 34 years old

/*
Explanation:
The User type defines the structure of a user object.

The processUser function receives two parameters:

1. user: an object of type User.
2. callback: a function that receives a User and returns a string.

The callback type is written as:

(user: User) => string

This means:
- The callback receives a User.
- The callback must return a string.

The processUser function also explicitly returns a string because it returns
the result produced by the callback.

Inside processUser:

return callback(user);

executes the callback and passes the User object to it.

In this example, the callback receives the user and returns:

"Marc is 34 years old"

Time Complexity: O(1)
The function performs a fixed number of operations. The callback used in this
example also performs a fixed number of operations.

Space Complexity: O(1)
No data structure whose size depends on the input is created.
*/
