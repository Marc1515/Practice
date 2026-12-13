/*
Ejercicio 22 — filterByProperty

Queremos crear una función genérica que filtre objetos
utilizando cualquiera de sus propiedades y devuelva
información sobre el resultado.


--------------------------------------------------
1. INTERFACE GENÉRICA
--------------------------------------------------

Crea una interface genérica llamada FilterResult.

Debe tener:

- items: T[]
- totalMatches: number


--------------------------------------------------
2. FUNCIÓN
--------------------------------------------------

Crea una función genérica llamada filterByProperty.

Debe recibir:

1. Un array de objetos de tipo T.
2. Una propiedad válida de T.
3. El valor que queremos buscar en esa propiedad.

Debe devolver un FilterResult<T>.


REGLAS:

- Filtra todos los objetos cuya propiedad coincida
  exactamente con el valor recibido.

- Conserva el tipo completo de los objetos.

- totalMatches debe indicar cuántos objetos coinciden.

- Si no hay coincidencias, devuelve:
    items: []
    totalMatches: 0

- No modifiques el array original.

- Los objetos filtrados deben conservar sus referencias
  originales.


--------------------------------------------------
3. EJEMPLOS
--------------------------------------------------

filterByProperty(users, "active", true)

Debe devolver todos los usuarios activos.


filterByProperty(products, "category", "Accessories")

Debe devolver todos los productos de esa categoría.


--------------------------------------------------
4. RESTRICCIONES
--------------------------------------------------

- Utiliza dos generics: T y K.
- K debe ser una propiedad válida de T.
- El tercer argumento debe utilizar T[K].
- Utiliza una interface genérica para el resultado.
- Escribe explícitamente el tipo de retorno.
- Utiliza filter().
- No uses any, unknown ni as.
- No modifiques los objetos originales.
- Intenta no recorrer el array más veces de las necesarias.
*/

export {};

const users = [
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Anna", active: false },
  { id: 3, name: "John", active: true },
  { id: 4, name: "Laura", active: false },
];

const products = [
  {
    id: 10,
    name: "Keyboard",
    category: "Accessories",
    price: 79.99,
  },
  {
    id: 20,
    name: "Mouse",
    category: "Accessories",
    price: 29.99,
  },
  {
    id: 30,
    name: "Monitor",
    category: "Displays",
    price: 249.99,
  },
];

interface FilterResult<T> {
  items: T[];
  totalMatches: number;
}

function filterByProperty<T, K extends keyof T>(
  list: T[],
  target: K,
  value: T[K],
): FilterResult<T> {
  const filteredItems = list.filter((item) => item[target] === value);

  return {
    items: filteredItems,
    totalMatches: filteredItems.length,
  };
}

const activeUsers = filterByProperty(users, "active", true);

const accessories = filterByProperty(products, "category", "Accessories");

const expensiveProduct = filterByProperty(products, "price", 249.99);

const notFound = filterByProperty(users, "name", "Peter");

console.log(activeUsers);
console.log(accessories);
console.log(expensiveProduct);
console.log(notFound);

// Estos ejemplos deberían producir errores de TypeScript:

// filterByProperty(users, "email", "test@example.com");
// filterByProperty(users, "active", "yes");
// filterByProperty(products, "price", "expensive");

/*
RESULTADOS ESPERADOS

activeUsers:

{
  items: [
    { id: 1, name: "Marc", active: true },
    { id: 3, name: "John", active: true }
  ],
  totalMatches: 2
}


accessories:

{
  items: [
    {
      id: 10,
      name: "Keyboard",
      category: "Accessories",
      price: 79.99
    },
    {
      id: 20,
      name: "Mouse",
      category: "Accessories",
      price: 29.99
    }
  ],
  totalMatches: 2
}


expensiveProduct:

{
  items: [
    {
      id: 30,
      name: "Monitor",
      category: "Displays",
      price: 249.99
    }
  ],
  totalMatches: 1
}


notFound:

{
  items: [],
  totalMatches: 0
}


TIPOS ESPERADOS

activeUsers:
FilterResult<User>

accessories:
FilterResult<Product>

expensiveProduct:
FilterResult<Product>

notFound:
FilterResult<User>
*/

/*
Explanation:
- FilterResult<T> is a generic interface that represents
  the result of filtering an array.

- T represents the complete type of each object.

- The function declares two generic type parameters:

    <T, K extends keyof T>

- T represents the type of each object in the array.

- K represents a valid property of T.

- The constraint K extends keyof T ensures that the
  selected property exists in T.

- The function receives:
    list: T[]
    target: K
    value: T[K]

- T[K] represents the type of the value stored in
  the selected property.

Example:

    filterByProperty(users, "active", true)

TypeScript infers:

    T = User
    K = "active"
    T[K] = boolean

- filter() creates a new array containing all objects
  whose selected property matches the provided value.

- Strict equality (===) is used to compare values.

- The function returns FilterResult<T>, containing:
    items: The filtered array.
    totalMatches: The number of matching elements.

- totalMatches is calculated using filteredItems.length,
  avoiding an additional traversal of the array.

- If no elements match, filter() returns an empty array.

- The original array is not modified.

- The filtered array preserves the original object references.

Time Complexity: O(n)
- filter() traverses the input array once.
- Accessing the length property takes O(1).
- Assuming constant-time property comparisons,
  the overall time complexity is O(n).

Space Complexity: O(n)
- filter() creates a new array containing matching elements.
- In the worst case, every element matches.
- Therefore, additional memory grows linearly
  with the number of input elements.
*/
