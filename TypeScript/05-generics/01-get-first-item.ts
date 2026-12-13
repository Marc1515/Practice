/*
Ejercicio 1 — getFirstItem

Crea una función genérica llamada getFirstItem.

La función debe:

- Recibir un array.
- Poder trabajar con arrays de cualquier tipo.
- Devolver el primer elemento del array.
- Si el array está vacío, devolver undefined.

La función debe conservar el tipo de los elementos del array.

Esto significa que:

- Si recibe number[], el resultado debe ser number | undefined.
- Si recibe string[], el resultado debe ser string | undefined.
- Si recibe User[], el resultado debe ser User | undefined.

No debes crear una versión diferente de la función para cada tipo.


DATOS DE PRUEBA:

const numbers = [10, 20, 30];

const names = ["Marc", "Anna", "John"];

interface User {
  id: number;
  name: string;
}

const users: User[] = [
  { id: 1, name: "Marc" },
  { id: 2, name: "Anna" },
];

const empty: number[] = [];


Prueba getFirstItem con los cuatro arrays.


RESULTADOS ESPERADOS:

10

"Marc"

{ id: 1, name: "Marc" }

undefined


IMPORTANTE:

- Debes utilizar un generic.
- No uses any.
- No uses unknown.
- No uses type assertions con "as".
- No crees varias funciones para diferentes tipos.
- Escribe explícitamente el tipo de retorno.
*/

export {};

const numbers = [10, 20, 30];

const names = ["Marc", "Anna", "John"];

interface User {
  id: number;
  name: string;
}

const users: User[] = [
  { id: 1, name: "Marc" },
  { id: 2, name: "Anna" },
];

const empty: number[] = [];

function getFirstItem<T>(array: T[]): T | undefined {
  return array[0];
}

console.log(getFirstItem(numbers));
console.log(getFirstItem(names));
console.log(getFirstItem(users));
console.log(getFirstItem(empty));

/*
Explanation:
- The function is generic because it declares a type parameter:

    <T>

- T represents the type of the elements inside the array.

- The parameter:

    array: T[]

  means that the function receives an array whose elements are of type T.

- TypeScript infers T automatically from the argument.

Examples:

    getFirstItem([10, 20, 30])
    T = number

    getFirstItem(["Marc", "Anna"])
    T = string

    getFirstItem(users)
    T = User

- The function returns:

    T | undefined

  because array[0] may not exist when the array is empty.

- This preserves the relationship between the input type and the output type.

For example:

    number[] -> number | undefined
    string[] -> string | undefined
    User[]   -> User | undefined

- A generic allows us to reuse the same function for many different types
  without using any, unknown, or creating multiple versions of the function.

Time Complexity: O(1)
- Accessing array[0] takes constant time.
- The function does not traverse the array.

Space Complexity: O(1)
- The function does not create any data structure that grows with the input size.
*/
