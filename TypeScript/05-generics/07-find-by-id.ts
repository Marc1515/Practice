/*
Ejercicio 7 — findById

Queremos crear una función genérica reutilizable para buscar objetos
dentro de arrays usando su propiedad id.


--------------------------------------------------
OBJETIVO
--------------------------------------------------

Crea una función llamada:

findById


Debe:

- Recibir un array de objetos.
- Recibir un id.
- Buscar el objeto cuyo id coincida.
- Devolver ese objeto si existe.
- Devolver undefined si no existe.


--------------------------------------------------
RESTRICCIÓN DEL GENERIC
--------------------------------------------------

La función debe funcionar con cualquier tipo de objeto siempre que tenga:

id: number


Por ejemplo:

User
Product
Order

deben funcionar si contienen:

id: number


--------------------------------------------------
DATOS DE PRUEBA
--------------------------------------------------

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

interface Order {
  id: number;
  total: number;
  completed: boolean;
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


const orders: Order[] = [
  {
    id: 100,
    total: 150,
    completed: true,
  },
  {
    id: 200,
    total: 80,
    completed: false,
  },
];


const user = findById(users, 2);

const product = findById(products, 10);

const order = findById(orders, 999);


console.log(user);
console.log(product);
console.log(order);



Resultado esperado:

{
  id: 2,
  name: "Anna",
  active: false
}

{
  id: 10,
  name: "Keyboard",
  price: 79.99
}

undefined



--------------------------------------------------
TIPOS QUE DEBERÍA INFERIR TYPESCRIPT
--------------------------------------------------

user:
User | undefined

product:
Product | undefined

order:
Order | undefined


--------------------------------------------------
CASO QUE DEBERÍA DAR ERROR
--------------------------------------------------

const categories = [
  { name: "Accessories" },
  { name: "Displays" }
];

findById(categories, 1);


Debe dar error porque los objetos no tienen:

id: number


--------------------------------------------------
IMPORTANTE
--------------------------------------------------

- Debes utilizar un generic.
- El generic debe estar restringido para exigir id: number.
- El array debe conservar el tipo completo de sus elementos.
- No uses any.
- No uses unknown.
- No uses as.
- No uses una union como User | Product | Order.
- No escribas varias versiones de la función.
- El tipo de retorno debe estar escrito explícitamente.
- No modifiques el array original.

Puedes usar find().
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

interface Order {
  id: number;
  total: number;
  completed: boolean;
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

const orders: Order[] = [
  {
    id: 100,
    total: 150,
    completed: true,
  },
  {
    id: 200,
    total: 80,
    completed: false,
  },
];

const user = findById(users, 2);

const product = findById(products, 10);

const order = findById(orders, 999);

function findById<T extends { id: number }>(
  array: T[],
  number: number,
): T | undefined {
  return array.find((item) => item.id === number);
}

console.log(user);
console.log(product);
console.log(order);

/*
Explanation:
- The function declares a generic type parameter T.

- T is constrained with:

    T extends { id: number }

  This means T can represent any object type as long as it contains:

    id: number

- The parameter:

    array: T[]

  means the function receives an array containing objects of type T.

- Because T preserves the complete object type, TypeScript keeps all
  properties of the original objects.

Examples:

    findById(users, 2)
    -> User | undefined

    findById(products, 10)
    -> Product | undefined

    findById(orders, 999)
    -> Order | undefined

- The return type is:

    T | undefined

  because find() returns the matching element if one exists,
  or undefined if no element matches the condition.

- The generic constraint guarantees that this expression is safe:

    item.id

  because every possible T must contain an id property of type number.

- A type without id cannot be passed to the function.

For example:

    const categories = [
      { name: "Accessories" },
      { name: "Displays" }
    ];

    findById(categories, 1);

would produce a TypeScript error because the objects do not satisfy:

    { id: number }

- The function is reusable and does not need to know about User,
  Product, Order, or any future object type in advance.

Time Complexity: O(n)
- find() may need to inspect every element before finding a match.
- In the worst case, the element is not found or is the last element.
- Therefore, the time complexity is O(n).

Space Complexity: O(1)
- find() does not create a new array.
- The function only keeps references to the current element and arguments.
*/
