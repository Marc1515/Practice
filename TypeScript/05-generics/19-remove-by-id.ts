/*
Ejercicio 19 — removeById

Queremos crear una función genérica que elimine un elemento
de un array utilizando su id y devuelva tanto el nuevo array
como el elemento eliminado.


--------------------------------------------------
1. INTERFACE GENÉRICA
--------------------------------------------------

Crea una interface genérica llamada RemoveResult.

Debe contener:

- items: T[]
- removed: T | undefined

items contendrá el array después de la eliminación.

removed contendrá el objeto eliminado o undefined
si no se ha encontrado ningún elemento.


--------------------------------------------------
2. FUNCIÓN
--------------------------------------------------

Crea una función genérica llamada removeById.

Debe recibir:

1. Un array de objetos de tipo T.
2. Un id de tipo number.

Debe devolver un RemoveResult<T>.


REGLAS:

- T debe tener, como mínimo, una propiedad id: number.
- Si el id existe, elimina ese elemento del nuevo array.
- Guarda el elemento eliminado en removed.
- Si no existe, removed debe ser undefined.
- Devuelve siempre un array nuevo.
- No modifiques el array original.
- Los objetos que permanecen en el array deben conservar
  sus referencias originales.
- Supón que los identificadores son únicos.


--------------------------------------------------
3. CASOS ESPECIALES
--------------------------------------------------

Si el id no existe:

{
  items: [...elementosOriginales],
  removed: undefined
}

Si el array está vacío:

{
  items: [],
  removed: undefined
}


--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- Utiliza un único generic T.
- Utiliza extends para restringir T.
- RemoveResult debe ser una interface genérica.
- Escribe explícitamente el tipo de retorno.
- No uses any, unknown ni as.
- No utilices splice().
- No modifiques los objetos originales.
- Puedes utilizar find() y filter().
- No es obligatorio resolverlo en una sola pasada.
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
  { id: 3, name: "John", active: true },
];

const products: Product[] = [
  { id: 10, name: "Keyboard", price: 79.99 },
  { id: 20, name: "Mouse", price: 29.99 },
];

const empty: User[] = [];

interface RemoveResult<T> {
  items: T[];
  removed: T | undefined;
}

function removeById<T extends { id: number }>(
  list: T[],
  number: number,
): RemoveResult<T> {
  const removedUser = {
    items: list.filter((item) => item.id !== number),
    removed: list.find((item) => item.id === number),
  };

  return removedUser;
}

// PRUEBAS

const removedUser = removeById(users, 2);

const removedProduct = removeById(products, 10);

const notFound = removeById(users, 999);

const emptyResult = removeById(empty, 1);

console.log(removedUser);
console.log(removedProduct);
console.log(notFound);
console.log(emptyResult);

// COMPROBACIONES DE REFERENCIAS

console.log(removedUser.items === users);
// false

console.log(removedUser.items[0] === users[0]);
// true

console.log(users.length);
// 3

/*
--------------------------------------------------
RESULTADOS ESPERADOS
--------------------------------------------------

removedUser:

{
  items: [
    { id: 1, name: "Marc", active: true },
    { id: 3, name: "John", active: true }
  ],
  removed: {
    id: 2,
    name: "Anna",
    active: false
  }
}


removedProduct:

{
  items: [
    { id: 20, name: "Mouse", price: 29.99 }
  ],
  removed: {
    id: 10,
    name: "Keyboard",
    price: 79.99
  }
}


notFound:

{
  items: [
    { id: 1, name: "Marc", active: true },
    { id: 2, name: "Anna", active: false },
    { id: 3, name: "John", active: true }
  ],
  removed: undefined
}


emptyResult:

{
  items: [],
  removed: undefined
}


--------------------------------------------------
TIPOS QUE DEBERÍA INFERIR TYPESCRIPT
--------------------------------------------------

removedUser:
RemoveResult<User>

removedProduct:
RemoveResult<Product>

notFound:
RemoveResult<User>

emptyResult:
RemoveResult<User>
*/

/*
Explanation:
- RemoveResult<T> is a generic interface that represents
  the result of removing an element from an array.

- The interface contains:
    items: T[]
    removed: T | undefined

- T represents the complete type of each object.

- The function declares a generic type parameter:

    T extends { id: number }

  This constraint guarantees that every object contains
  an id property of type number.

- The function receives an array of T and an id,
  and returns RemoveResult<T>.

- filter() creates a new array containing all elements
  whose id does not match the requested id.

- find() searches for the element whose id matches.

- If a matching element exists, removed contains that object.

- Otherwise, removed is undefined.

- Both operations preserve the original object types.

Examples:

    removeById(users, 2)
    -> RemoveResult<User>

    removeById(products, 10)
    -> RemoveResult<Product>

- The original array is never modified.

- The objects that remain in the resulting array preserve
  their original references.

- The removed object also retains its original reference.

- If the id does not exist, the function returns a new
  array containing all original elements and removed
  is undefined.

- If the array is empty, it returns:
    {
      items: [],
      removed: undefined
    }

Time Complexity: O(n)
- filter() traverses the entire array once.
- find() may also traverse the entire array in the worst case.
- Therefore, the worst-case execution time is O(2n),
  which simplifies to O(n).

Space Complexity: O(n)
- filter() creates a new array containing up to n elements.
- find() does not create an additional array.
- The result object requires constant additional space.
- Therefore, the overall space complexity is O(n).
*/
