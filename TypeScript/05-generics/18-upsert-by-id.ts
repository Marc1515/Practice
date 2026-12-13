/*
Ejercicio 18 — upsertById

Queremos crear una función genérica que permita insertar
o actualizar elementos de un array mediante su id.

Debe funcionar con cualquier tipo de objeto que tenga,
como mínimo:

- id: number


--------------------------------------------------
FUNCIÓN
--------------------------------------------------

Crea una función genérica llamada:

upsertById

Debe recibir:

1. Un array de objetos de tipo T.
2. Un nuevo objeto de tipo T.

Debe devolver un nuevo array de tipo T[].


--------------------------------------------------
REGLAS
--------------------------------------------------

CASO 1: El id ya existe.

- Busca el elemento con el mismo id.
- Sustitúyelo por una copia del nuevo objeto.
- Los demás objetos mantienen sus referencias originales.


CASO 2: El id no existe.

- Añade una copia del nuevo objeto al final del array.
- Los objetos existentes mantienen sus referencias.


CASO 3: El array está vacío.

- Devuelve un array que contenga una copia del
  nuevo objeto.


IMPORTANTE:

- No modifiques el array original.
- No modifiques los objetos originales.
- Crea un nuevo array en todos los casos.
- Supón que los ids del array son únicos.


--------------------------------------------------
DATOS DE PRUEBA
--------------------------------------------------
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
  { id: 10, name: "Keyboard", price: 79.99 },
  { id: 20, name: "Mouse", price: 29.99 },
];

function upsertById<T extends { id: number }>(list: T[], object: T): T[] {
  let hasChanged = false;
  const newList = list.map((item) => {
    if (item.id === object.id) {
      const newItem = {
        ...object,
      };
      hasChanged = true;
      return newItem;
    }
    return item;
  });

  if (!hasChanged) {
    newList.push({ ...object });
  }

  return newList;
}

// Descomenta las pruebas cuando tengas la función.

const updatedUsers = upsertById(users, {
  id: 2,
  name: "Laura",
  active: true,
});

const insertedUser = upsertById(users, {
  id: 3,
  name: "John",
  active: true,
});

const updatedProducts = upsertById(products, {
  id: 10,
  name: "Mechanical Keyboard",
  price: 99.99,
});

const emptyResult = upsertById([] as User[], {
  id: 1,
  name: "Marc",
  active: true,
});

console.log(updatedUsers);
console.log(insertedUser);
console.log(updatedProducts);
console.log(emptyResult);

/*
RESULTADOS ESPERADOS

updatedUsers:

[
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Laura", active: true }
]


insertedUser:

[
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Anna", active: false },
  { id: 3, name: "John", active: true }
]


updatedProducts:

[
  { id: 10, name: "Mechanical Keyboard", price: 99.99 },
  { id: 20, name: "Mouse", price: 29.99 }
]


emptyResult:

[
  { id: 1, name: "Marc", active: true }
]


--------------------------------------------------
COMPROBACIONES DE REFERENCIAS
--------------------------------------------------

// El array resultante siempre debe ser nuevo.

console.log(updatedUsers === users);
// false


// El objeto sustituido debe ser nuevo.

console.log(updatedUsers[1] === users[1]);
// false


// Los objetos que no cambian conservan su referencia.

console.log(updatedUsers[0] === users[0]);
// true


// El array original no debe cambiar.

console.log(users[1].name);
// "Anna"


--------------------------------------------------
RESTRICCIONES
--------------------------------------------------

- Utiliza un único generic T.
- Restringe T para exigir id: number.
- Escribe explícitamente el tipo de retorno.
- Usa map() y/o some() si lo consideras necesario.
- No uses any, unknown ni as dentro de la función.
- No modifiques el array original.
- No modifiques los objetos originales.
- Conserva todas las propiedades de cada objeto.
*/

/*
Explanation:
- The function declares a generic type parameter T.

- T is constrained using:

    T extends { id: number }

  This allows the function to work with any object type
  that contains at least an id of type number.

- The function receives:
    list: T[]
    object: T

  And returns:
    T[]

- map() creates a new array by iterating over the original array.

- During each iteration, the current item's id is compared
  with the new object's id.

- If both IDs match:
    - A shallow copy of the new object is created.
    - hasChanged is set to true.
    - The copied object replaces the existing element.

- If the IDs do not match, the original item reference
  is preserved.

- After map() finishes, hasChanged indicates whether
  a matching element was found.

- If no matching element was found, a shallow copy
  of the new object is appended to newList using push().

- push() is safe here because newList is a new array,
  not the original input array.

- If the original array is empty, the function returns
  a new array containing a copy of the provided object.

- The original array and its objects are never modified.

- Unchanged objects preserve their original references,
  while inserted or replaced objects receive new references.

- This pattern is commonly known as an upsert:
  update an existing element or insert a new one.

Time Complexity: O(n)
- map() traverses the entire input array once.
- Each element requires a constant-time ID comparison.
- Assuming fixed-size objects, shallow copies take O(1).
- Therefore, the overall time complexity is O(n).

Space Complexity: O(n)
- map() creates a new array containing n elements.
- Only the inserted or replaced object is copied.
- The additional memory grows linearly with the
  number of elements in the input array.
*/
