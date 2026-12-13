/*
Ejercicio 27 — filterPropertyReport

Crea una función genérica que filtre un array de objetos
por una propiedad y devuelva un informe con:

- Los objetos que coincidan.
- Los valores de la propiedad seleccionada de esos objetos.
- El número total de coincidencias.


1. INTERFAZ

Crea una interfaz genérica FilterReport<T, V>.

Debe contener:

- items: T[]
- values: V[]
- totalMatches: number


2. FUNCIÓN

Nombre: filterPropertyReport

Recibe:

- Un array de objetos.
- Una propiedad válida de esos objetos.
- El valor que queremos buscar.

Devuelve un FilterReport con los tipos correctos.


3. RESTRICCIONES

- Utiliza dos generics: T y K.
- Utiliza keyof y T[K].
- Escribe explícitamente el tipo de retorno.
- Utiliza filter() y map().
- No utilices any, unknown ni as.
- No modifiques los datos originales.
- Si no hay coincidencias, devuelve arrays vacíos
  y totalMatches igual a 0.

No necesitas utilizar Map, reduce ni bucles.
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
  category: "Accessories" | "Displays";
}

const users: User[] = [
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Anna", active: false },
  { id: 3, name: "John", active: true },
];

const products: Product[] = [
  { id: 10, name: "Keyboard", category: "Accessories" },
  { id: 20, name: "Mouse", category: "Accessories" },
  { id: 30, name: "Monitor", category: "Displays" },
];

interface FilterReport<T, V> {
  items: T[];
  values: V[];
  totalMatches: number;
}

function filterPropertyReport<T, K extends keyof T>(
  list: T[],
  property: K,
  value: T[K],
): FilterReport<T, T[K]> {
  const items = list.filter((item) => item[property] === value);

  return {
    items,
    values: items.map((item) => item[property]),
    totalMatches: items.length,
  };
}

const activeUsers = filterPropertyReport(users, "active", true);

const accessories = filterPropertyReport(products, "category", "Accessories");

const notFound = filterPropertyReport(users, "name", "Peter");

console.log(activeUsers);
console.log(accessories);
console.log(notFound);

// Comprobación de referencias
//console.log(activeUsers.items[0] === users[0]);

// CASOS INVÁLIDOS

// Deben producir errores de TypeScript:

// filterPropertyReport(users, "active", "yes");

// filterPropertyReport(products, "price", 50);

/*
RESULTADOS ESPERADOS

activeUsers:
{
  items: [
    { id: 1, name: "Marc", active: true },
    { id: 3, name: "John", active: true }
  ],
  values: [true, true],
  totalMatches: 2
}

accessories:
{
  items: [
    { id: 10, name: "Keyboard", category: "Accessories" },
    { id: 20, name: "Mouse", category: "Accessories" }
  ],
  values: ["Accessories", "Accessories"],
  totalMatches: 2
}

notFound:
{
  items: [],
  values: [],
  totalMatches: 0
}

Comprobación de referencias:
true


TIPOS ESPERADOS

activeUsers:
FilterReport<User, boolean>

accessories:
FilterReport<Product, "Accessories" | "Displays">

notFound:
FilterReport<User, string>
*/

/*
Explanation:
- FilterReport<T, V> is a generic interface with
  two independent type parameters.

- T represents the complete object type.
- V represents the type of the extracted values.

- The interface contains:
    items: T[]
    values: V[]
    totalMatches: number

- The function declares two generic parameters:

    <T, K extends keyof T>

- T represents the type of each object in the array.
- K represents a valid property of T.
- T[K] represents the type of the selected property's value.

- The return type is FilterReport<T, T[K]>.

Example:

    filterPropertyReport(users, "active", true)

TypeScript infers:

    T = User
    K = "active"
    T[K] = boolean

Return type:

    FilterReport<User, boolean>

- filter() creates a new array containing all objects
  whose selected property matches the requested value.

- map() extracts the selected property's value
  from each matching object.

- The values array preserves duplicates because
  every matching object contributes one value.

- totalMatches is calculated using items.length,
  avoiding an additional traversal.

- If no objects match, the function returns:
    items: []
    values: []
    totalMatches: 0

- The original array and its objects are not modified.
- The filtered array preserves the original object references.

Time Complexity: O(n)
- filter() traverses the input array once: O(n).
- map() traverses the filtered elements: O(m).
- Since m <= n, the overall complexity is O(n).
- Property comparisons are assumed to take constant time.

Space Complexity: O(n)
- filter() creates a new array containing up to n objects.
- map() creates another array containing their values.
- Both arrays require O(n) additional space
  in the worst case.
*/
