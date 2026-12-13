/*
Ejercicio 12 — createSelection

Queremos crear una estructura genérica que represente una lista de opciones
y el elemento seleccionado.


--------------------------------------------------
INTERFACE GENÉRICA
--------------------------------------------------

Crea una interface genérica llamada:

Selection

Debe tener:

{
  options: T[];
  selected: T | undefined;
}


--------------------------------------------------
FUNCIÓN
--------------------------------------------------

Crea una función genérica llamada:

createSelection

Debe recibir:

1. Un array de elementos de tipo T.
2. Un índice de tipo number.

Debe devolver:

Selection<T>


La propiedad:

options

debe contener el array recibido.


La propiedad:

selected

debe contener el elemento que se encuentre en la posición indicada.

Si el índice no existe, selected debe ser:

undefined


--------------------------------------------------
DATOS DE PRUEBA
--------------------------------------------------

interface User {
  id: number;
  name: string;
}


const names = [
  "Marc",
  "Anna",
  "John",
];


const numbers = [
  10,
  20,
  30,
];


const users: User[] = [
  {
    id: 1,
    name: "Marc",
  },
  {
    id: 2,
    name: "Anna",
  },
];


const nameSelection = createSelection(names, 1);

const numberSelection = createSelection(numbers, 0);

const userSelection = createSelection(users, 1);

const invalidSelection = createSelection(users, 10);


console.log(nameSelection);
console.log(numberSelection);
console.log(userSelection);
console.log(invalidSelection);


/*
Resultados esperados:

{
  options: ["Marc", "Anna", "John"],
  selected: "Anna"
}


{
  options: [10, 20, 30],
  selected: 10
}


{
  options: [
    { id: 1, name: "Marc" },
    { id: 2, name: "Anna" }
  ],
  selected: {
    id: 2,
    name: "Anna"
  }
}


{
  options: [
    { id: 1, name: "Marc" },
    { id: 2, name: "Anna" }
  ],
  selected: undefined
}



--------------------------------------------------
TIPOS QUE DEBERÍA INFERIR TYPESCRIPT
--------------------------------------------------

nameSelection:
Selection<string>

numberSelection:
Selection<number>

userSelection:
Selection<User>

invalidSelection:
Selection<User>


--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- Selection debe ser una interface genérica.
- createSelection debe ser una función genérica.
- Usa un único generic T.
- El parámetro del array debe ser T[].
- El retorno debe ser Selection<T>.
- No uses any.
- No uses unknown.
- No uses as.
- No necesitas map(), reduce() ni find().
- No modifiques el array original.
- Escribe explícitamente el tipo de retorno.
*/

export {};

interface Selection<T> {
  options: T[];
  selected: T | undefined;
}

interface User {
  id: number;
  name: string;
}

const names = ["Marc", "Anna", "John"];

const numbers = [10, 20, 30];

const users: User[] = [
  {
    id: 1,
    name: "Marc",
  },
  {
    id: 2,
    name: "Anna",
  },
];

const nameSelection = createSelection(names, 1);

const numberSelection = createSelection(numbers, 0);

const userSelection = createSelection(users, 1);

const invalidSelection = createSelection(users, 10);

function createSelection<T>(list: T[], index: number): Selection<T> {
  return {
    options: list,
    selected: list[index],
  };
}

console.log(nameSelection);
console.log(numberSelection);
console.log(userSelection);
console.log(invalidSelection);

/*
Explanation:
- Selection<T> is a generic interface.

- T represents the type of each element inside the options array.

Example:

    Selection<string>

means:

    {
      options: string[];
      selected: string | undefined;
    }

- createSelection<T> receives:

    list: T[]
    index: number

- The index itself is always a number.

- What can be undefined is the element found at that index.

For example:

    list[1]

may return a value of type T.

But:

    list[10]

may return undefined if that position does not exist.

- The function returns:

    Selection<T>

which preserves the same type used by the input array.

Examples:

    createSelection(names, 1)
    -> Selection<string>

    createSelection(numbers, 0)
    -> Selection<number>

    createSelection(users, 1)
    -> Selection<User>

- The selected property is declared as:

    T | undefined

because the requested index may not exist.

- The options property references the original array.

- The original array is not modified.

Time Complexity: O(1)
- Accessing an array element by index is constant time.
- Reading and assigning the array reference is also constant time.

Space Complexity: O(1)
- The function creates one small object.
- The original array is referenced, not copied.
*/
