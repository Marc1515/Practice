/*
Ejercicio 5 — ApiResponse<T>

Queremos crear una estructura reutilizable para representar respuestas
de una API.

Una respuesta correcta siempre tiene:

- success: true
- data: algún tipo de dato
- message: string

El problema es que "data" puede contener cosas completamente diferentes
dependiendo del endpoint.


--------------------------------------------------
1. CREA UNA INTERFACE GENÉRICA
--------------------------------------------------

Crea una interface llamada:

ApiResponse

Debe recibir un generic T.

Su estructura debe ser:

{
  success: true;
  data: T;
  message: string;
}


--------------------------------------------------
2. CREA ESTOS TIPOS
--------------------------------------------------

User:

{
  id: number;
  name: string;
  email: string;
}


Product:

{
  id: number;
  name: string;
  price: number;
}


--------------------------------------------------
3. CREA ESTAS RESPUESTAS
--------------------------------------------------

Crea:

const userResponse

Debe ser una ApiResponse cuyo data sea un User.

Datos:

success: true

data:
{
  id: 1,
  name: "Marc",
  email: "marc@example.com"
}

message:
"User loaded successfully"


Después crea:

const productsResponse

Debe ser una ApiResponse cuyo data sea un ARRAY de Product.

Datos:

success: true

data:
[
  {
    id: 1,
    name: "Keyboard",
    price: 79.99
  },
  {
    id: 2,
    name: "Mouse",
    price: 29.99
  }
]

message:
"Products loaded successfully"


--------------------------------------------------
4. CREA UNA FUNCIÓN GENÉRICA
--------------------------------------------------

Crea:

getResponseData

La función debe:

- Recibir una ApiResponse<T>.
- Devolver únicamente su data.
- Mantener exactamente el tipo almacenado dentro de data.
- Declarar explícitamente el tipo de retorno.


Ejemplos conceptuales:

getResponseData(userResponse)

TypeScript debe saber que devuelve:

User


getResponseData(productsResponse)

TypeScript debe saber que devuelve:

Product[]


--------------------------------------------------
DATOS A MOSTRAR
--------------------------------------------------

const userData = getResponseData(userResponse);

const productsData = getResponseData(productsResponse);

console.log(userData);
console.log(productsData);



Resultado esperado:

{
  id: 1,
  name: "Marc",
  email: "marc@example.com"
}

[
  {
    id: 1,
    name: "Keyboard",
    price: 79.99
  },
  {
    id: 2,
    name: "Mouse",
    price: 29.99
  }
]



--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- ApiResponse debe ser genérica.
- Debes utilizar <T>.
- No uses any.
- No uses unknown.
- No uses "as".
- No crees una ApiResponse diferente para User y Product.
- productsResponse debe reutilizar la misma interface genérica.
- getResponseData debe ser también genérica.
- El retorno de getResponseData debe conservar T.
*/

export {};

interface ApiResponse<T> {
  success: true;
  data: T;
  message: string;
}

type User = {
  id: number;
  name: string;
  email: string;
};

type Product = {
  id: number;
  name: string;
  price: number;
};

const userResponse: ApiResponse<User> = {
  success: true,

  data: {
    id: 1,
    name: "Marc",
    email: "marc@example.com",
  },

  message: "User loaded successfully",
};

const productsResponse: ApiResponse<Product[]> = {
  success: true,

  data: [
    {
      id: 1,
      name: "Keyboard",
      price: 79.99,
    },
    {
      id: 2,
      name: "Mouse",
      price: 29.99,
    },
  ],

  message: "Products loaded successfully",
};

function getResponseData<T>(response: ApiResponse<T>): T {
  return response.data;
}

console.log(getResponseData(userResponse));
console.log(getResponseData(productsResponse));

/*
Explanation:
- ApiResponse is a generic interface:

    interface ApiResponse<T>

- T represents the exact type stored inside the data property.

- This allows the same interface to be reused with different data types.

Examples:

    ApiResponse<User>

means:

    data: User

while:

    ApiResponse<Product[]>

means:

    data: Product[]

- The generic does not need to represent a single object.
  T can also be an array, another interface, a primitive, or another complex type.

- getResponseData is also generic:

    function getResponseData<T>(
      response: ApiResponse<T>
    ): T

- The function receives an ApiResponse<T> and returns response.data.

- Because data is declared as T, the return type is also exactly T.

Examples:

    getResponseData(userResponse)
    -> User

    getResponseData(productsResponse)
    -> Product[]

- Writing T | T[] would be incorrect because T may already be an array.

For example:

    T = Product[]

Then:

    T | T[]

would become conceptually:

    Product[] | Product[][]

which does not represent the real return type.

- The generic preserves the exact relationship between the type stored
  in ApiResponse.data and the value returned by getResponseData.

Time Complexity: O(1)
- The function only accesses one object property.

Space Complexity: O(1)
- The function does not create additional data structures.
*/
