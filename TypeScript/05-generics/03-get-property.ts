/*
Ejercicio 3 — getProperty

Crea una función genérica llamada getProperty.

La función debe:

- Recibir un objeto.
- Recibir el nombre de una propiedad de ese objeto.
- Devolver el valor de esa propiedad.
- La propiedad recibida debe existir realmente en el objeto.
- TypeScript debe inferir correctamente el tipo del valor devuelto.


--------------------------------------------------
EJEMPLO CONCEPTUAL
--------------------------------------------------

Tenemos:

interface User {
  id: number;
  name: string;
  active: boolean;
}

const user: User = {
  id: 1,
  name: "Marc",
  active: true,
};


getProperty(user, "name")

Debe devolver:

"Marc"

Y TypeScript debe saber que el resultado es:

string


getProperty(user, "id")

Debe devolver:

1

Y TypeScript debe saber que el resultado es:

number


getProperty(user, "active")

Debe devolver:

true

Y TypeScript debe saber que el resultado es:

boolean


--------------------------------------------------
MUY IMPORTANTE
--------------------------------------------------

Esto NO debería ser válido:

getProperty(user, "email")

Porque "email" no existe dentro de User.

TypeScript debería marcarlo como error antes incluso de ejecutar el código.


--------------------------------------------------
DATOS DE PRUEBA
--------------------------------------------------

interface User {
  id: number;
  name: string;
  active: boolean;
}

const user: User = {
  id: 1,
  name: "Marc",
  active: true,
};


interface Product {
  id: number;
  name: string;
  price: number;
}

const product: Product = {
  id: 10,
  name: "Keyboard",
  price: 79.99,
};


const userName = getProperty(user, "name");

const userActive = getProperty(user, "active");

const productPrice = getProperty(product, "price");


console.log(userName);
console.log(userActive);
console.log(productPrice);


Resultados esperados:

Marc
true
79.99



--------------------------------------------------
TIPOS QUE DEBERÍA INFERIR TYPESCRIPT
--------------------------------------------------

userName:
string

userActive:
boolean

productPrice:
number


--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- Debes utilizar DOS generic type parameters.
- Uno representará el objeto.
- El otro representará una key válida de ese objeto.
- Debes utilizar keyof.
- No uses any.
- No uses unknown.
- No uses "as".
- No uses overloads.
- El tipo de retorno debe estar escrito explícitamente.
- La función debe funcionar con diferentes tipos de objetos.
*/

export {};

interface User {
  id: number;
  name: string;
  active: boolean;
}

const user: User = {
  id: 1,
  name: "Marc",
  active: true,
};

interface Product {
  id: number;
  name: string;
  price: number;
}

const product: Product = {
  id: 10,
  name: "Keyboard",
  price: 79.99,
};

const userName = getProperty(user, "name");

const userActive = getProperty(user, "active");

const productPrice = getProperty(product, "price");

function getProperty<T, U extends keyof T>(object: T, key: U): T[U] {
  return object[key];
}

console.log(userName);
console.log(userActive);
console.log(productPrice);

/*
Explanation:
- The function declares two generic type parameters:

    <T, U extends keyof T>

- T represents the object type.

- keyof T produces a union containing all valid property names of T.

For example:

    interface User {
      id: number;
      name: string;
      active: boolean;
    }

    keyof User

is equivalent to:

    "id" | "name" | "active"

- U represents one specific key of T.

- The constraint:

    U extends keyof T

  ensures that the key passed to the function must really exist
  inside the object.

- The parameter:

    key: U

  therefore cannot be an arbitrary string.

- The return type:

    T[U]

  means:
  "the type of property U inside type T".

Examples:

    getProperty(user, "name")
    -> string

    getProperty(user, "active")
    -> boolean

    getProperty(product, "price")
    -> number

- TypeScript infers both generic types automatically.

For:

    getProperty(user, "name")

TypeScript infers approximately:

    T = User
    U = "name"

Therefore:

    T[U] = User["name"] = string

- Bracket notation is used:

    object[key]

  because the property name is stored in a variable.

- Invalid properties are rejected at compile time.

For example:

    getProperty(user, "email")

would fail because:

    "email"

is not part of:

    keyof User

Time Complexity: O(1)
- Accessing a property by key is a constant-time operation.

Space Complexity: O(1)
- The function does not create additional structures that grow
  with the input size.
*/
