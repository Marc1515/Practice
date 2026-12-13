/*
Ejercicio 2 — createPair

Crea una función genérica llamada createPair.

La función debe recibir dos valores que pueden ser de tipos diferentes
y devolverlos dentro de un tuple.


Ejemplos conceptuales:

createPair("Marc", 34)

Debe inferir:

T = string
U = number

y devolver:

["Marc", 34]


createPair(true, "Active")

Debe inferir:

T = boolean
U = string

y devolver:

[true, "Active"]


--------------------------------------------------
DATOS DE PRUEBA
--------------------------------------------------

const pair1 = createPair("Marc", 34);

const pair2 = createPair(true, "Active");

const pair3 = createPair(
  { id: 1, name: "Keyboard" },
  79.99
);

console.log(pair1);
console.log(pair2);
console.log(pair3);


--------------------------------------------------
RESULTADOS ESPERADOS
--------------------------------------------------

["Marc", 34]

[true, "Active"]

[
  { id: 1, name: "Keyboard" },
  79.99
]


--------------------------------------------------
TIPOS QUE DEBERÍA INFERIR TYPESCRIPT
--------------------------------------------------

pair1:
[string, number]

pair2:
[boolean, string]

pair3:
[
  { id: number; name: string },
  number
]


--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- Debes utilizar DOS generic type parameters.
- No uses any.
- No uses unknown.
- No uses "as".
- No crees overloads.
- El tipo de retorno debe estar escrito explícitamente.
- El primer elemento del tuple debe mantener el tipo del primer argumento.
- El segundo elemento debe mantener el tipo del segundo argumento.
*/

export {};

function createPair<T, U>(value1: T, value2: U): [T, U] {
  return [value1, value2];
}

const pair1 = createPair("Marc", 34);

const pair2 = createPair(true, "Active");

const pair3 = createPair({ id: 1, name: "Keyboard" }, 79.99);

console.log(pair1);
console.log(pair2);
console.log(pair3);

/*
Explanation:
- The function declares two generic type parameters:

    <T, U>

- T represents the type of the first argument.
- U represents the type of the second argument.

- The parameters are:

    value1: T
    value2: U

- The return type is a tuple:

    [T, U]

- A tuple is useful here because each position keeps its own specific type.

For example:

    createPair("Marc", 34)

TypeScript infers:

    T = string
    U = number

So the result type is:

    [string, number]

- If a normal array type such as:

    (T | U)[]

  were used instead, TypeScript would only know that every position could
  contain either T or U.

- Using [T, U] preserves the relationship between:

    first argument  -> first tuple position
    second argument -> second tuple position

- TypeScript infers the generic types automatically, so they usually do not
  need to be written explicitly when calling the function.

Time Complexity: O(1)
- The function performs a fixed number of operations.

Space Complexity: O(1)
- The function creates a tuple containing exactly two elements.
*/
