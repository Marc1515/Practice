/*
Ejercicio 8 — getUserContact

Crea los types necesarios para representar:

Address:
- city: string
- country: string

User:
- id: number
- name: string
- email: string
- address: Address opcional

Después crea una función llamada getUserContact que:

- Reciba un objeto de tipo User.
- Devuelva un string.

Si el usuario tiene address, debe devolver:

"Marc - marc@email.com - Dublin, Ireland"

Si el usuario no tiene address, debe devolver:

"Anna - anna@email.com - No address"

Importante:
- Debes crear tú los types.
- address debe ser una propiedad opcional.
- Debes reutilizar el type Address dentro de User.
- El parámetro debe estar tipado como User.
- El retorno debe estar tipado explícitamente como string.
- No uses any.
*/

export {};

type Address = {
  city: string;
  country: string;
};

type User = {
  id: number;
  name: string;
  email: string;
  address?: Address;
};

const user1 = {
  id: 1,
  name: "Marc",
  email: "marc@email.com",
  address: {
    city: "Dublin",
    country: "Ireland",
  },
};

const user2 = {
  id: 2,
  name: "Anna",
  email: "anna@email.com",
};

function getUserContact(user: User): string {
  const address = !user.address
    ? "No address"
    : `${user.address.city}, ${user.address.country}`;

  return `${user.name} - ${user.email} - ${address}`;
}

console.log(getUserContact(user1));
console.log(getUserContact(user2));

// Resultado esperado:
// Marc - marc@email.com - Dublin, Ireland
// Anna - anna@email.com - No address

/*
Explanation:
The Address type defines the structure of an address object.

The User type contains an optional address property:

address?: Address

This means that address can either contain an Address object or be undefined.

The getUserContact function receives a User object and explicitly returns
a string.

A ternary operator is used to determine the address text.

If user.address does not exist, the value becomes:

"No address"

Otherwise, the city and country are read from the Address object.

The result is stored in a const because its value is assigned once and
does not need to be reassigned.

Finally, the function returns a formatted string containing the user's
name, email, and address information.

TypeScript could infer that this function returns a string automatically,
but explicitly writing ": string" makes the function contract clearer
and is useful practice.

Time Complexity: O(1)
The function performs a fixed number of property accesses and operations
regardless of the input size.

Space Complexity: O(1)
The function only creates a fixed number of string values and does not
create data structures whose size depends on the input.
*/
