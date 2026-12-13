/*
Ejercicio 11 — createListResponse

Queremos crear una estructura genérica para representar una lista de datos
junto con información adicional.

--------------------------------------------------
INTERFACE GENÉRICA
--------------------------------------------------

Crea una interface genérica llamada:

ListResponse

Debe tener:

{
  items: T[];
  total: number;
}


--------------------------------------------------
FUNCIÓN
--------------------------------------------------

Crea una función genérica llamada:

createListResponse

Debe:

- Recibir un array de elementos de tipo T.
- Devolver un ListResponse<T>.
- Guardar el array recibido dentro de items.
- Guardar en total la cantidad de elementos del array.
- No modificar el array original.


--------------------------------------------------
DATOS DE PRUEBA
--------------------------------------------------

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
  {
    id: 1,
    name: "Marc",
  },
  {
    id: 2,
    name: "Anna",
  },
];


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
  {
    id: 30,
    name: "Monitor",
    price: 249.99,
  },
];


const userResponse = createListResponse(users);

const productResponse = createListResponse(products);


console.log(userResponse);
console.log(productResponse);


/*
Resultados esperados:

{
  items: [
    {
      id: 1,
      name: "Marc"
    },
    {
      id: 2,
      name: "Anna"
    }
  ],
  total: 2
}


{
  items: [
    {
      id: 10,
      name: "Keyboard",
      price: 79.99
    },
    {
      id: 20,
      name: "Mouse",
      price: 29.99
    },
    {
      id: 30,
      name: "Monitor",
      price: 249.99
    }
  ],
  total: 3
}


Tipos que debería inferir TypeScript:

userResponse:
ListResponse<User>

productResponse:
ListResponse<Product>



--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- ListResponse debe ser una interface genérica.
- createListResponse debe ser una función genérica.
- Usa el mismo T en la interface y en la función.
- No uses any.
- No uses unknown.
- No uses as.
- Escribe explícitamente el tipo de retorno.
*/

export {};

interface ListResponse<T> {
  items: T[];
  total: number;
}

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
  {
    id: 1,
    name: "Marc",
  },
  {
    id: 2,
    name: "Anna",
  },
];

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
  {
    id: 30,
    name: "Monitor",
    price: 249.99,
  },
];

const userResponse = createListResponse(users);

const productResponse = createListResponse(products);

function createListResponse<T>(list: T[]): ListResponse<T> {
  return {
    items: list,
    total: list.length,
  };
}

console.log(userResponse);
console.log(productResponse);

/*
Explanation:
- ListResponse<T> is a generic interface.

- T represents the type of each element stored inside the items array.

- The interface:

    interface ListResponse<T> {
      items: T[];
      total: number;
    }

  can therefore be reused with different types.

Examples:

    ListResponse<User>
    ListResponse<Product>

- createListResponse<T> receives:

    list: T[]

  and returns:

    ListResponse<T>

- The same generic T is used in both the function parameter and
  the return type.

- This preserves the relationship between the input array and
  the returned response.

For example:

    createListResponse(users)

TypeScript infers:

    T = User

Therefore:

    list: User[]
    return: ListResponse<User>

- The items property stores the original array.

- The total property stores the number of elements using:

    list.length

- The function does not modify the original array.

Time Complexity: O(1)
- Reading list.length is constant time.
- The function does not traverse the array.

Space Complexity: O(1)
- The function creates one small response object.
- The existing array is referenced, not copied.
*/
