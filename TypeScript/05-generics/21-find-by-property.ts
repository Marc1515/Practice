/*
Ejercicio 21 — findByProperty

Queremos crear una función genérica que permita buscar
un objeto dentro de un array utilizando cualquiera de
sus propiedades.

Hasta ahora hemos creado funciones que buscaban por id.
Esta vez queremos poder buscar por name, active, price
o cualquier otra propiedad válida del objeto.


--------------------------------------------------
1. FUNCIÓN
--------------------------------------------------

Crea una función genérica llamada:

findByProperty

Debe recibir:

1. Un array de objetos de tipo T.
2. Una propiedad válida de T.
3. El valor que queremos buscar en esa propiedad.

Debe devolver:

- El primer objeto que coincida con la búsqueda.
- undefined si no existe ninguno.


--------------------------------------------------
2. REGLAS DE TIPADO
--------------------------------------------------

Debes utilizar DOS generics.

T:
Representa el tipo completo del objeto.

K:
Representa una propiedad válida de T.

El tercer argumento debe tener exactamente el tipo
correspondiente a la propiedad elegida.

Por ejemplo:

Si seleccionas "name", el valor debe ser string.

Si seleccionas "active", el valor debe ser boolean.

Si seleccionas "price", el valor debe ser number.


--------------------------------------------------
3. DATOS DE PRUEBA
--------------------------------------------------
*/

export {};

interface User {
  id: number;
  name: string;
  active: boolean;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

const users: User[] = [
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Anna", active: false },
  { id: 3, name: "John", active: true },
];

const products: Product[] = [
  { id: 10, name: "Keyboard", price: 79.99 },
  { id: 20, name: "Mouse", price: 29.99 },
  { id: 30, name: "Monitor", price: 249.99 },
];

function findByProperty<T, K extends keyof T>(
  list: T[],
  target: K,
  value: T[K],
): T | undefined {
  return list.find((item) => item[target] === value);
}

// PRUEBAS

const userByName = findByProperty(users, "name", "Anna");

const userByStatus = findByProperty(users, "active", true);

const productByPrice = findByProperty(products, "price", 29.99);

const notFound = findByProperty(users, "name", "Peter");

const emptyResult = findByProperty([] as User[], "id", 1);

console.log(userByName);
console.log(userByStatus);
console.log(productByPrice);
console.log(notFound);
console.log(emptyResult);

/*
--------------------------------------------------
RESULTADOS ESPERADOS
--------------------------------------------------

userByName:

{
  id: 2,
  name: "Anna",
  active: false
}


userByStatus:

{
  id: 1,
  name: "Marc",
  active: true
}


productByPrice:

{
  id: 20,
  name: "Mouse",
  price: 29.99
}


notFound:

undefined


emptyResult:

undefined


--------------------------------------------------
TIPOS QUE DEBERÍA INFERIR TYPESCRIPT
--------------------------------------------------

userByName:
User | undefined

userByStatus:
User | undefined

productByPrice:
Product | undefined

notFound:
User | undefined


--------------------------------------------------
CASOS INVÁLIDOS
--------------------------------------------------

// Estos ejemplos deben producir errores de TypeScript.

// findByProperty(users, "email", "marc@example.com");

// findByProperty(users, "active", "yes");

// findByProperty(products, "price", "cheap");


--------------------------------------------------
RESTRICCIONES
--------------------------------------------------

- Utiliza dos generics: T y K.
- Utiliza keyof.
- Utiliza T[K].
- Escribe explícitamente el tipo de retorno.
- No uses any, unknown ni as dentro de la función.
- No modifiques el array original.
- No crees arrays adicionales.
- Utiliza find().
*/

/*
Explanation:
- The function declares two generic type parameters:

    <T, K extends keyof T>

- T represents the complete type of each object in the array.

- K represents a valid property of T.

- The constraint K extends keyof T ensures that the
  selected property actually exists in T.

- The function receives:
    list: T[]
    target: K
    value: T[K]

- T[K] represents the type of the value stored in
  property K of T.

Example:

    findByProperty(users, "name", "Anna")

TypeScript infers:

    T = User
    K = "name"
    T[K] = string

Therefore, the third argument must be a string.

Another example:

    findByProperty(users, "active", true)

TypeScript infers:

    T = User
    K = "active"
    T[K] = boolean

- find() traverses the array until it finds the first
  element whose selected property matches the value.

- Bracket notation is used to access the selected
  property dynamically:

    item[target]

- Strict equality (===) compares the property value
  with the requested value.

- The return type is T | undefined because find()
  returns the matching object or undefined if none exists.

- The complete object type T is preserved.

- The original array and its objects are not modified.

Time Complexity: O(n)
- find() may traverse the entire array in the worst case.
- Each comparison takes constant time for primitive values.

Space Complexity: O(1)
- find() does not create a new array.
- The function only returns a reference to an existing
  object or undefined.
*/
