/*
Ejercicio 9 — getPropertyValues

Queremos crear una función genérica que reciba:

1. Un array de objetos.
2. Una propiedad válida de esos objetos.

Y devuelva un nuevo array con los valores de esa propiedad.


--------------------------------------------------
EJEMPLO
--------------------------------------------------

interface User {
  id: number;
  name: string;
  active: boolean;
}

const users: User[] = [
  {
    id: 1,
    name: "Marc",
    active: true,
  },
  {
    id: 2,
    name: "Anna",
    active: false,
  },
];


getPropertyValues(users, "name");

Debe devolver:

["Marc", "Anna"]

Y TypeScript debe inferir:

string[]


getPropertyValues(users, "id");

Debe devolver:

[1, 2]

Y TypeScript debe inferir:

number[]


getPropertyValues(users, "active");

Debe devolver:

[true, false]

Y TypeScript debe inferir:

boolean[]


--------------------------------------------------
OTRO TIPO
--------------------------------------------------

interface Product {
  id: number;
  name: string;
  price: number;
}

const products: Product[] = [
  {
    id: 10,
    name: "Keyboard",
    price: 79.99,
  },
  {
    id: 20,
    name: "Mouse",
    price: 29.99,
  },
];


getPropertyValues(products, "price");

Debe devolver:

[79.99, 29.99]

Y TypeScript debe inferir:

number[]


--------------------------------------------------
CASOS INVÁLIDOS
--------------------------------------------------

Esto debe dar error:

getPropertyValues(users, "email");

Porque:

"email"

no existe dentro de User.


--------------------------------------------------
DATOS DE PRUEBA
--------------------------------------------------

interface User {
  id: number;
  name: string;
  active: boolean;
}

const users: User[] = [
  {
    id: 1,
    name: "Marc",
    active: true,
  },
  {
    id: 2,
    name: "Anna",
    active: false,
  },
];


interface Product {
  id: number;
  name: string;
  price: number;
}

const products: Product[] = [
  {
    id: 10,
    name: "Keyboard",
    price: 79.99,
  },
  {
    id: 20,
    name: "Mouse",
    price: 29.99,
  },
];


const userNames = getPropertyValues(users, "name");

const userIds = getPropertyValues(users, "id");

const userStatuses = getPropertyValues(users, "active");

const productPrices = getPropertyValues(products, "price");


console.log(userNames);
console.log(userIds);
console.log(userStatuses);
console.log(productPrices);



Resultados esperados:

["Marc", "Anna"]

[1, 2]

[true, false]

[79.99, 29.99]



--------------------------------------------------
TIPOS QUE DEBERÍA INFERIR TYPESCRIPT
--------------------------------------------------

userNames:
string[]

userIds:
number[]

userStatuses:
boolean[]

productPrices:
number[]


--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- Debes usar DOS generics.
- Uno representa el tipo de cada objeto.
- El otro representa una key válida de ese objeto.
- Usa keyof.
- Usa T[K].
- La key debe determinar el tipo de los elementos del array resultante.
- No uses any.
- No uses unknown.
- No uses as.
- No uses overloads.
- No modifiques el array original.
- Escribe explícitamente el tipo de retorno.

Puedes usar map().
*/

export {};

interface User {
  id: number;
  name: string;
  active: boolean;
}

const users: User[] = [
  {
    id: 1,
    name: "Marc",
    active: true,
  },
  {
    id: 2,
    name: "Anna",
    active: false,
  },
];

interface Product {
  id: number;
  name: string;
  price: number;
}

const products: Product[] = [
  {
    id: 10,
    name: "Keyboard",
    price: 79.99,
  },
  {
    id: 20,
    name: "Mouse",
    price: 29.99,
  },
];

const userNames = getPropertyValues(users, "name");

const userIds = getPropertyValues(users, "id");

const userStatuses = getPropertyValues(users, "active");

const productPrices = getPropertyValues(products, "price");

function getPropertyValues<T, K extends keyof T>(list: T[], value: K): T[K][] {
  return list.map((item) => {
    return item[value];
  });
}

console.log(userNames);
console.log(userIds);
console.log(userStatuses);
console.log(productPrices);

/*
Explanation:
- The function declares two generic type parameters:

    <T, K extends keyof T>

- T represents the type of each object inside the array.

- keyof T produces a union containing all valid property names of T.

- K represents one specific valid property of T.

- The parameter:

    list: T[]

  means that the function receives an array of objects of type T.

- The parameter:

    value: K

  means that the second argument must be a valid property of T.

- The return type:

    T[K][]

  means:
  "an array containing values of the type stored in property K of T".

Example:

    interface User {
      id: number;
      name: string;
      active: boolean;
    }

If:

    T = User
    K = "name"

then:

    T[K]
    = User["name"]
    = string

Therefore:

    T[K][]

becomes:

    string[]

- The same function can preserve different result types:

    getPropertyValues(users, "name")
    -> string[]

    getPropertyValues(users, "id")
    -> number[]

    getPropertyValues(users, "active")
    -> boolean[]

- map() transforms every object into the value stored in the selected property.

- The original array is not modified.

- Invalid properties are rejected by TypeScript because K is constrained by:

    K extends keyof T

Time Complexity: O(n)
- map() traverses the entire input array once.
- Each property access is O(1).
- Therefore, the total time complexity is O(n).

Space Complexity: O(n)
- map() creates a new array containing one value for every input object.
- Therefore, the additional space grows linearly with the input size.
*/
