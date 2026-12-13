/*
Ejercicio 11 — filterUsers

Crea un type llamado User con estas propiedades:

- id: number
- name: string
- age: number

Después crea un type llamado UserFilter que represente una función que:

- Reciba un User.
- Devuelva un boolean.

Después crea una función llamada filterUsers que:

- Reciba un array de User.
- Reciba un callback de tipo UserFilter.
- Devuelva un array de User.
- Debe devolver únicamente los usuarios para los que el callback devuelva true.

Importante:
- Debes crear tú los types.
- Debes reutilizar UserFilter en la firma de filterUsers.
- El array de entrada debe estar correctamente tipado.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

export {};

type User = {
  id: number;
  name: string;
  age: number;
};

type UserFilter = (user: User) => boolean;

const users: User[] = [
  {
    id: 1,
    name: "Marc",
    age: 34,
  },
  {
    id: 2,
    name: "Anna",
    age: 17,
  },
  {
    id: 3,
    name: "John",
    age: 25,
  },
];

function filterUsers(users: User[], callback: UserFilter): User[] {
  return users.filter(callback);
}

const adults = filterUsers(users, (user) => {
  return user.age >= 18;
});

console.log(adults);

// Resultado esperado:
// [
//   { id: 1, name: "Marc", age: 34 },
//   { id: 3, name: "John", age: 25 }
// ]

/*
Explanation:
The User type defines the structure of each user object.

The UserFilter type represents a function that:
- receives a User
- returns a boolean

type UserFilter = (user: User) => boolean;

The filterUsers function receives:
- users: an array of User objects
- callback: a function of type UserFilter

The function explicitly returns User[].

The array filter method calls the callback once for each user.

If the callback returns true, that user is included in the new array.
If the callback returns false, that user is excluded.

In this example, the callback checks:

user.age >= 18

Therefore, only users who are 18 or older are returned.

Time Complexity: O(n)
The filter method iterates through the users array once.

Space Complexity: O(n)
A new array is created to store the users that pass the filter.
In the worst case, every user is included in the new array.
*/
