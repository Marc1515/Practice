/*
Ejercicio 10 — wrapItems

Queremos crear una función genérica que transforme cualquier array
en un nuevo array de objetos.

Cada elemento original debe quedar dentro de una propiedad llamada:

value


--------------------------------------------------
EJEMPLO
--------------------------------------------------

wrapItems([10, 20, 30])

Debe devolver:

[
  { value: 10 },
  { value: 20 },
  { value: 30 }
]


Si hacemos:

wrapItems(["Marc", "Anna"])

Debe devolver:

[
  { value: "Marc" },
  { value: "Anna" }
]


--------------------------------------------------
INTERFACE GENÉRICA
--------------------------------------------------

Crea una interface genérica llamada:

WrappedItem

Debe representar esta estructura:

{
  value: T;
}


--------------------------------------------------
FUNCIÓN
--------------------------------------------------

Crea una función genérica:

wrapItems

Debe:

- Recibir un array de T.
- Recorrer el array.
- Crear un WrappedItem<T> por cada elemento.
- Devolver un nuevo array.
- No modificar el array original.


--------------------------------------------------
DATOS DE PRUEBA
--------------------------------------------------

interface User {
  id: number;
  name: string;
}

const numbers = [10, 20, 30];

const names = ["Marc", "Anna"];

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


const wrappedNumbers = wrapItems(numbers);

const wrappedNames = wrapItems(names);

const wrappedUsers = wrapItems(users);


console.log(wrappedNumbers);
console.log(wrappedNames);
console.log(wrappedUsers);



Resultados esperados:

[
  { value: 10 },
  { value: 20 },
  { value: 30 }
]

[
  { value: "Marc" },
  { value: "Anna" }
]

[
  {
    value: {
      id: 1,
      name: "Marc"
    }
  },
  {
    value: {
      id: 2,
      name: "Anna"
    }
  }
]



--------------------------------------------------
TIPOS QUE DEBERÍA INFERIR TYPESCRIPT
--------------------------------------------------

wrappedNumbers:

WrappedItem<number>[]


wrappedNames:

WrappedItem<string>[]


wrappedUsers:

WrappedItem<User>[]


--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- WrappedItem debe ser una interface genérica.
- wrapItems debe ser una función genérica.
- No uses any.
- No uses unknown.
- No uses as.
- No uses overloads.
- Escribe explícitamente el tipo de retorno.
- No modifiques el array original.

Puedes usar map().
*/

export {};

interface WrappedItem<T> {
  value: T;
}

interface User {
  id: number;
  name: string;
}

const numbers = [10, 20, 30];

const names = ["Marc", "Anna"];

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

const wrappedNumbers = wrapItems(numbers);

const wrappedNames = wrapItems(names);

const wrappedUsers = wrapItems(users);

function wrapItems<T>(list: T[]): WrappedItem<T>[] {
  return list.map((item) => {
    return {
      value: item,
    };
  });
}

console.log(wrappedNumbers);
console.log(wrappedNames);
console.log(wrappedUsers);

/*
Explanation:
- WrappedItem<T> is a generic interface.

- T represents the type stored inside the value property:

    interface WrappedItem<T> {
      value: T;
    }

- wrapItems<T> receives:

    T[]

  which means an array of elements of type T.

- The function returns:

    WrappedItem<T>[]

  which means an array of objects where every object contains:

    value: T

Example:

    wrapItems([10, 20, 30])

TypeScript infers:

    T = number

Therefore:

    T[]
    -> number[]

and:

    WrappedItem<T>[]
    -> WrappedItem<number>[]

- map() transforms every original element into a new object:

    item

becomes:

    {
      value: item
    }

- The generic preserves the original element type.

Examples:

    number[]
    -> WrappedItem<number>[]

    string[]
    -> WrappedItem<string>[]

    User[]
    -> WrappedItem<User>[]

- The original array is not modified because map() creates a new array.

Time Complexity: O(n)
- map() traverses the entire input array once.

Space Complexity: O(n)
- map() creates a new array containing one WrappedItem for every input element.
*/
