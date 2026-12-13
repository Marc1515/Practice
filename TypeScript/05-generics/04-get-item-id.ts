/*
Ejercicio 4 — getItemId

Queremos crear una función genérica que pueda trabajar con diferentes
tipos de objetos, pero solo si esos objetos tienen una propiedad id.


La función debe llamarse:

getItemId


Debe:

- Recibir un objeto genérico.
- Aceptar únicamente objetos que tengan una propiedad:

    id: number

- Devolver el valor de id.
- Mantener el resto del tipo del objeto completamente libre.


--------------------------------------------------
EJEMPLO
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

interface Order {
  id: number;
  total: number;
  completed: boolean;
}


Todos estos tipos deberían ser válidos porque contienen:

id: number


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

interface Order {
  id: number;
  total: number;
  completed: boolean;
}

const user: User = {
  id: 1,
  name: "Marc",
};

const product: Product = {
  id: 10,
  name: "Keyboard",
  price: 79.99,
};

const order: Order = {
  id: 101,
  total: 150,
  completed: true,
};


console.log(getItemId(user));
console.log(getItemId(product));
console.log(getItemId(order));



Resultado esperado:

1
10
101



--------------------------------------------------
CASO QUE DEBERÍA DAR ERROR
--------------------------------------------------

const category = {
  name: "Accessories"
};

getItemId(category);


TypeScript debería marcar error porque category NO tiene:

id: number


--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- Debes usar un generic.
- Debes usar extends para restringir el generic.
- No uses any.
- No uses unknown.
- No uses "as".
- No crees una union con User | Product | Order.
- La función debe seguir funcionando con futuros tipos que también tengan id.
- El tipo de retorno debe escribirse explícitamente.
*/

export {};

interface User {
  id: number;
  name: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
}

interface Order {
  id: number;
  total: number;
  completed: boolean;
}

const user: User = {
  id: 1,
  name: "Marc",
};

const product: Product = {
  id: 10,
  name: "Keyboard",
  price: 79.99,
};

const order: Order = {
  id: 101,
  total: 150,
  completed: true,
};

function getItemId<T extends { id: number }>(object: T): number {
  return object.id;
}

console.log(getItemId(user));
console.log(getItemId(product));
console.log(getItemId(order));

/*
Explanation:
- The function declares a generic type parameter:

    <T>

- T is restricted using:

    T extends { id: number }

- This means T can represent any object type, as long as it contains
  at least this property:

    id: number

- The rest of the object's structure is unrestricted.

Examples of valid types:

    User
    Product
    Order

  because all of them contain:

    id: number

- A type without id would not satisfy the constraint.

For example:

    const category = {
      name: "Accessories"
    };

    getItemId(category);

  would produce a TypeScript error because category does not contain:

    id: number

- The parameter:

    object: T

  preserves the complete original object type.

- The function only returns:

    object.id

- Because the generic constraint guarantees that id is always a number,
  the explicit return type can simply be:

    number

- A second generic is not necessary because the function is not working
  with an arbitrary property. It always accesses the same known property: id.

Time Complexity: O(1)
- Accessing object.id is a constant-time operation.

Space Complexity: O(1)
- The function does not create additional data structures.
*/
