/*
Ejercicio 13 — getValueOrDefault

Queremos crear una función genérica que reciba:

1. Un valor que puede existir o ser undefined.
2. Un valor por defecto.

La función debe devolver:

- El primer valor si existe.
- El valor por defecto si el primero es undefined.


--------------------------------------------------
EJEMPLOS
--------------------------------------------------

getValueOrDefault("Marc", "Unknown")

Debe devolver:

"Marc"


getValueOrDefault(undefined, "Unknown")

Debe devolver:

"Unknown"


getValueOrDefault(10, 0)

Debe devolver:

10


getValueOrDefault(undefined, 0)

Debe devolver:

0


--------------------------------------------------
IMPORTANTE SOBRE LOS TIPOS
--------------------------------------------------

Los dos valores deben pertenecer al mismo tipo genérico.

Por ejemplo:

getValueOrDefault("Marc", "Unknown")

T = string


getValueOrDefault(10, 0)

T = number


Esto debería dar error:

getValueOrDefault("Marc", 0)

porque un valor es string y el otro number.


--------------------------------------------------
DATOS DE PRUEBA
--------------------------------------------------

interface User {
  id: number;
  name: string;
}

const defaultUser: User = {
  id: 0,
  name: "Unknown",
};


const name = getValueOrDefault("Marc", "Unknown");

const missingName = getValueOrDefault(
  undefined,
  "Unknown"
);

const age = getValueOrDefault(34, 0);

const missingAge = getValueOrDefault(
  undefined,
  0
);

const user = getValueOrDefault(
  {
    id: 1,
    name: "Marc",
  },
  defaultUser
);

const missingUser = getValueOrDefault(
  undefined,
  defaultUser
);


console.log(name);
console.log(missingName);
console.log(age);
console.log(missingAge);
console.log(user);
console.log(missingUser);


/*
Resultados esperados:

Marc

Unknown

34

0

{
  id: 1,
  name: "Marc"
}

{
  id: 0,
  name: "Unknown"
}



--------------------------------------------------
TIPOS QUE DEBERÍA INFERIR TYPESCRIPT
--------------------------------------------------

name:
string

missingName:
string

age:
number

missingAge:
number

user:
User

missingUser:
User


--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- Usa un único generic T.
- El primer parámetro debe poder ser T o undefined.
- El segundo parámetro debe ser T.
- El retorno debe ser T.
- No uses any.
- No uses unknown.
- No uses as.
- No uses overloads.
- Escribe explícitamente el tipo de retorno.
*/

export {};

interface User {
  id: number;
  name: string;
}

const defaultUser: User = {
  id: 0,
  name: "Unknown",
};

const name = getValueOrDefault("Marc", "Unknown");

const missingName = getValueOrDefault(undefined, "Unknown");

const age = getValueOrDefault(34, 0);

const missingAge = getValueOrDefault(undefined, 0);

const user = getValueOrDefault(
  {
    id: 1,
    name: "Marc",
  },
  defaultUser,
);

const missingUser = getValueOrDefault(undefined, defaultUser);

function getValueOrDefault<T>(value: T | undefined, defValue: T): T {
  return value === undefined ? defValue : value;
}

console.log(name);
console.log(missingName);
console.log(age);
console.log(missingAge);
console.log(user);
console.log(missingUser);

/*
Explanation:
- The function declares one generic type parameter: T.

- T represents the type of value that the function works with.

- The first parameter is:

    value: T | undefined

  This means the value can be either T or undefined.

- The second parameter is:

    defValue: T

  This guarantees that a fallback value of type T is available.

- The return type is T because the function always returns
  either the original value or the fallback value.

- The ternary operator checks whether value is undefined:

    value === undefined ? defValue : value

- If value is undefined, the function returns defValue.
  Otherwise, it returns value.

- Comparing explicitly with undefined is important because
  values such as 0, false and "" are valid and must be preserved.

Examples:

    getValueOrDefault("Marc", "Unknown")
    -> string

    getValueOrDefault(undefined, 0)
    -> number

    getValueOrDefault(undefined, defaultUser)
    -> User

- TypeScript infers T from the provided arguments.

- The function is reusable without creating separate
  implementations for strings, numbers or objects.

Time Complexity: O(1)
- The function performs a single comparison and returns one value.

Space Complexity: O(1)
- The function does not create additional data structures.
- When returning an object, it returns the existing reference
  rather than copying the object.
*/
