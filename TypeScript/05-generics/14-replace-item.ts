/*
Ejercicio 14 — replaceItem

Queremos crear una función genérica que sustituya un elemento
de un array sin modificar el array original.


--------------------------------------------------
FUNCIÓN
--------------------------------------------------

Crea una función genérica llamada:

replaceItem

Debe recibir:

1. Un array de elementos de tipo T.
2. Un índice de tipo number.
3. Un nuevo elemento de tipo T.


Debe devolver:

- Un nuevo array de tipo T[].
- El elemento situado en el índice indicado debe ser sustituido
  por el nuevo elemento.
- El array original no debe modificarse.


--------------------------------------------------
EJEMPLOS
--------------------------------------------------

replaceItem([10, 20, 30], 1, 99)

Resultado:

[10, 99, 30]


replaceItem(["Marc", "Anna", "John"], 0, "Laura")

Resultado:

["Laura", "Anna", "John"]


--------------------------------------------------
CASO ESPECIAL
--------------------------------------------------

Si el índice no existe, devuelve un nuevo array con
los mismos elementos, sin modificar el original.

Ejemplo:

replaceItem([10, 20, 30], 10, 99)

Resultado:

[10, 20, 30]


--------------------------------------------------
DATOS DE PRUEBA
--------------------------------------------------

interface User {
  id: number;
  name: string;
}

const numbers = [10, 20, 30];

const names = ["Marc", "Anna", "John"];

const users: User[] = [
  { id: 1, name: "Marc" },
  { id: 2, name: "Anna" },
];

const updatedNumbers = replaceItem(numbers, 1, 99);

const updatedNames = replaceItem(names, 0, "Laura");

const updatedUsers = replaceItem(
  users,
  1,
  { id: 2, name: "John" }
);

const invalidIndex = replaceItem(numbers, 10, 99);


console.log(updatedNumbers);
console.log(updatedNames);
console.log(updatedUsers);
console.log(invalidIndex);

// Comprobar que los arrays originales no cambian.
console.log(numbers);
console.log(users);


/*
RESULTADOS ESPERADOS:

[10, 99, 30]

["Laura", "Anna", "John"]

[
  { id: 1, name: "Marc" },
  { id: 2, name: "John" }
]

[10, 20, 30]

// Arrays originales:

[10, 20, 30]

[
  { id: 1, name: "Marc" },
  { id: 2, name: "Anna" }
]


--------------------------------------------------
TIPOS QUE DEBERÍA INFERIR TYPESCRIPT
--------------------------------------------------

updatedNumbers:
number[]

updatedNames:
string[]

updatedUsers:
User[]

invalidIndex:
number[]


--------------------------------------------------
RESTRICCIONES
--------------------------------------------------

- Usa un único generic T.
- El nuevo elemento debe utilizar el mismo T que el array.
- Escribe explícitamente el tipo de retorno.
- No uses any, unknown ni as.
- No modifiques el array original.
- No utilices splice().
- Utiliza map().
*/

export {};

interface User {
  id: number;
  name: string;
}

const numbers = [10, 20, 30];

const names = ["Marc", "Anna", "John"];

const users: User[] = [
  { id: 1, name: "Marc" },
  { id: 2, name: "Anna" },
];

const updatedNumbers = replaceItem(numbers, 1, 99);

const updatedNames = replaceItem(names, 0, "Laura");

const updatedUsers = replaceItem(users, 1, { id: 2, name: "John" });

const invalidIndex = replaceItem(numbers, 10, 99);

function replaceItem<T>(list: T[], target: number, value: T): T[] {
  return list.map((item, index) => {
    if (target === index) {
      return value;
    }

    return item;
  });
}

console.log(updatedNumbers);
console.log(updatedNames);
console.log(updatedUsers);
console.log(invalidIndex);

// Comprobar que los arrays originales no cambian.
console.log(numbers);
console.log(users);

/*
Explanation:
- The function declares a generic type parameter T.

- T represents the type of each element in the array.

- The function receives:
    list: T[]
    target: number
    value: T

- The return type is T[], preserving the element type
  of the original array.

- map() creates a new array by iterating over every element.

- During each iteration, the current index is compared
  with the target index.

- If the indexes match, the new value replaces the
  current element in the resulting array.

- Otherwise, the original element is returned.

- If the target index does not exist, no condition matches
  and map() returns a new array with all the original elements.

- The original array is never modified.

- The copy is shallow: objects that are not replaced
  remain shared references between the two arrays.

Time Complexity: O(n)
- map() traverses the entire array once, regardless of
  whether the target index exists.

Space Complexity: O(n)
- map() creates a new array containing n elements.
*/
