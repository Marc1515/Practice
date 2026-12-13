/*
Ejercicio 26 — getPropertyEntries

Crea una función genérica que reciba un array de objetos
y una propiedad, y devuelva un nuevo array.

Cada elemento del nuevo array debe contener:

- item: el objeto original.
- value: el valor de la propiedad seleccionada.


1. INTERFAZ

Crea una interfaz genérica llamada PropertyEntry<T, V>.

Debe contener:

- item: T
- value: V


2. FUNCIÓN

Nombre: getPropertyEntries

Recibe:

- Un array de objetos de tipo T.
- Una propiedad válida de T.

Devuelve un array de PropertyEntry.

El tipo de value debe corresponder a la propiedad
seleccionada.


3. RESTRICCIONES

- Utiliza T, K, keyof y T[K].
- Utiliza map().
- Escribe explícitamente el tipo de retorno.
- No utilices any, unknown ni as.
- No modifiques los objetos originales.
- Conserva las referencias originales.
*/

export {};

interface User {
  id: number;
  name: string;
  active: boolean;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

const users: User[] = [
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Anna", active: false },
];

const products: Product[] = [
  { id: 10, name: "Keyboard", price: 79 },
  { id: 20, name: "Mouse", price: 29 },
];

const emptyUsers: User[] = [];

interface PropertyEntry<T, V> {
  item: T;
  value: V;
}

function getPropertyEntries<T, K extends keyof T>(
  list: T[],
  property: K,
): PropertyEntry<T, T[K]>[] {
  return list.map((item) => {
    return {
      item: item,
      value: item[property],
    };
  });
}

const names = getPropertyEntries(users, "name");
const statuses = getPropertyEntries(users, "active");
const prices = getPropertyEntries(products, "price");
const emptyResult = getPropertyEntries(emptyUsers, "name");

console.log(names);
console.log(statuses);
console.log(prices);
console.log(emptyResult);

// Comprobación de referencias
console.log(names[0].item === users[0]);

/*
RESULTADOS ESPERADOS

names:
[
  {
    item: { id: 1, name: "Marc", active: true },
    value: "Marc"
  },
  {
    item: { id: 2, name: "Anna", active: false },
    value: "Anna"
  }
]

statuses:
[
  {
    item: { id: 1, name: "Marc", active: true },
    value: true
  },
  {
    item: { id: 2, name: "Anna", active: false },
    value: false
  }
]

prices:
[
  {
    item: { id: 10, name: "Keyboard", price: 79 },
    value: 79
  },
  {
    item: { id: 20, name: "Mouse", price: 29 },
    value: 29
  }
]

emptyResult:
[]

Comprobación de referencias:
true


TIPOS ESPERADOS

names:
PropertyEntry<User, string>[]

statuses:
PropertyEntry<User, boolean>[]

prices:
PropertyEntry<Product, number>[]


CASO INVÁLIDO

// Debe producir un error de TypeScript:
// getPropertyEntries(users, "email");
*/

/*
Explanation:
- PropertyEntry<T, V> is a generic interface with
  two independent type parameters.

- T represents the complete object type.
- V represents the type of the extracted value.

- The function declares two generic parameters:

    <T, K extends keyof T>

- T represents the type of each object in the array.
- K represents a valid property of T.
- T[K] represents the type of that property's value.

- The return type is PropertyEntry<T, T[K]>[].

  PropertyEntry<T, T[K]> represents one entry.
  The final [] indicates an array of those entries.

Example:

    getPropertyEntries(users, "name")

TypeScript infers:

    T = User
    K = "name"
    T[K] = string

Return type:

    PropertyEntry<User, string>[]

- map() creates a new array containing one entry
  for each object in the original array.

- Each entry contains:
    item: A reference to the original object.
    value: The value of the selected property.

- Bracket notation item[property] allows dynamic
  property access.

- The original array and its objects are not modified.

- If the input array is empty, the function returns [].

Time Complexity: O(n)
- map() traverses the input array once.
- Each iteration performs constant-time operations.

Space Complexity: O(n)
- map() creates a new array with n elements.
- Each element is a new object containing two properties.
- Original object references are preserved.
*/
