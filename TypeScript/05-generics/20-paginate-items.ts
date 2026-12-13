/*
Ejercicio 20 — paginateItems

Queremos crear una función genérica que divida un array en páginas.

La función debe servir para cualquier tipo de dato:
usuarios, productos, pedidos, números, etc.


--------------------------------------------------
1. INTERFACE GENÉRICA
--------------------------------------------------

Crea una interface genérica llamada PaginatedResult.

Debe contener:

- items: T[]
- totalItems: number
- currentPage: number
- totalPages: number


--------------------------------------------------
2. FUNCIÓN
--------------------------------------------------

Crea una función genérica llamada paginateItems.

Debe recibir:

1. Un array de elementos de tipo T.
2. El número de página solicitado (page).
3. El número de elementos por página (pageSize).

Debe devolver un PaginatedResult<T>.


--------------------------------------------------
3. REGLAS
--------------------------------------------------

items:
Debe contener únicamente los elementos correspondientes
a la página solicitada.

totalItems:
Número total de elementos del array original.

currentPage:
Número de página solicitado.

totalPages:
Número total de páginas necesarias.


IMPORTANTE:

- Las páginas empiezan en 1, no en 0.
- Si la página solicitada no existe, items debe ser [].
- Si el array está vacío, totalPages debe ser 0.
- Puedes asumir que page y pageSize son enteros positivos.
- No modifiques el array original.


--------------------------------------------------
4. EJEMPLO DE PAGINACIÓN
--------------------------------------------------

Tenemos este array:

["Marc", "Anna", "John", "Laura", "Peter"]

Y solicitamos:

page = 2
pageSize = 2

La distribución sería:

Página 1: ["Marc", "Anna"]
Página 2: ["John", "Laura"]
Página 3: ["Peter"]

Por tanto, la función debe devolver:

{
  items: ["John", "Laura"],
  totalItems: 5,
  currentPage: 2,
  totalPages: 3
}


--------------------------------------------------
5. DATOS DE PRUEBA
--------------------------------------------------
*/

export {};

interface User {
  id: number;
  name: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

const users: User[] = [
  { id: 1, name: "Marc" },
  { id: 2, name: "Anna" },
  { id: 3, name: "John" },
  { id: 4, name: "Laura" },
  { id: 5, name: "Peter" },
];

const products: Product[] = [
  { id: 10, name: "Keyboard", price: 79.99 },
  { id: 20, name: "Mouse", price: 29.99 },
  { id: 30, name: "Monitor", price: 249.99 },
];

const empty: User[] = [];

interface PaginatedResult<T> {
  items: T[];
  totalItems: number;
  currentPage: number;
  totalPages: number;
}

function paginateItems<T>(
  list: T[],
  page: number,
  pageSize: number,
): PaginatedResult<T> {
  const start = (page - 1) * pageSize;
  const items = list.slice(start, start + pageSize);

  return {
    items,
    totalItems: list.length,
    currentPage: page,
    totalPages: Math.ceil(list.length / pageSize),
  };
}

// Descomenta las pruebas cuando tengas la función.

const firstPage = paginateItems(users, 1, 2);
const secondPage = paginateItems(users, 2, 2);
const thirdPage = paginateItems(users, 3, 2);
const invalidPage = paginateItems(users, 4, 2);

const productPage = paginateItems(products, 1, 2);
const emptyPage = paginateItems(empty, 1, 2);

console.log(firstPage);
console.log(secondPage);
console.log(thirdPage);
console.log(invalidPage);
console.log(productPage);
console.log(emptyPage);

/*
--------------------------------------------------
RESULTADOS ESPERADOS
--------------------------------------------------

firstPage:

{
  items: [
    { id: 1, name: "Marc" },
    { id: 2, name: "Anna" }
  ],
  totalItems: 5,
  currentPage: 1,
  totalPages: 3
}


secondPage:

{
  items: [
    { id: 3, name: "John" },
    { id: 4, name: "Laura" }
  ],
  totalItems: 5,
  currentPage: 2,
  totalPages: 3
}


thirdPage:

{
  items: [
    { id: 5, name: "Peter" }
  ],
  totalItems: 5,
  currentPage: 3,
  totalPages: 3
}


invalidPage:

{
  items: [],
  totalItems: 5,
  currentPage: 4,
  totalPages: 3
}


productPage:

{
  items: [
    { id: 10, name: "Keyboard", price: 79.99 },
    { id: 20, name: "Mouse", price: 29.99 }
  ],
  totalItems: 3,
  currentPage: 1,
  totalPages: 2
}


emptyPage:

{
  items: [],
  totalItems: 0,
  currentPage: 1,
  totalPages: 0
}


--------------------------------------------------
TIPOS QUE DEBERÍA INFERIR TYPESCRIPT
--------------------------------------------------

firstPage:
PaginatedResult<User>

productPage:
PaginatedResult<Product>

emptyPage:
PaginatedResult<User>


--------------------------------------------------
RESTRICCIONES
--------------------------------------------------

- Utiliza un único generic T.
- PaginatedResult debe ser una interface genérica.
- Escribe explícitamente el tipo de retorno.
- No uses any, unknown ni as.
- No modifiques el array original.
- No necesitas map(), reduce() ni filter().
- Puedes utilizar slice() y Math.ceil().
*/

/*
Explanation:
- The function declares a generic type parameter T.

- T represents the type of each element in the array.

- The function receives:
    list: T[]
    page: number
    pageSize: number

  And returns:
    PaginatedResult<T>

- The generic preserves the original element type.

Examples:
    paginateItems(users, 1, 2)
    -> PaginatedResult<User>

    paginateItems(products, 1, 2)
    -> PaginatedResult<Product>

- Pages start at 1, but array indexes start at 0.

- The starting index is calculated using:

    const start = (page - 1) * pageSize;

- slice() creates a new array containing only the
  elements belonging to the requested page.

- The ending index is excluded:

    list.slice(start, start + pageSize)

- totalItems contains the length of the original array.

- currentPage contains the requested page number.

- totalPages is calculated using:

    Math.ceil(list.length / pageSize)

  Math.ceil() rounds up to include partially filled pages.

- If the requested page does not exist, slice() returns [].

- If the original array is empty, totalPages is 0.

- The original array is never modified.

- slice() performs a shallow copy, so the returned
  array shares object references with the original.

Time Complexity: O(k)
- slice() copies up to k elements from the requested page.
- k is at most pageSize.
- The remaining operations take constant time.

Space Complexity: O(k)
- slice() creates a new array containing k elements.
- No additional structures proportional to the
  original array size are created.
*/
