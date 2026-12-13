/*
Ejercicio 23 — replacePropertyValue

Crea una función genérica que permita reemplazar el valor
de una propiedad en TODOS los objetos de un array que
coincidan con el valor que estamos buscando.


--------------------------------------------------
1. FUNCIÓN
--------------------------------------------------

Nombre: replacePropertyValue

Debe recibir:

1. Un array de objetos de tipo T.
2. Una propiedad válida de T.
3. El valor actual que queremos buscar.
4. El nuevo valor por el que queremos reemplazarlo.

Debe devolver un nuevo array del mismo tipo que
el array original.


--------------------------------------------------
2. EJEMPLO
--------------------------------------------------

Tenemos estos usuarios:

[
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Anna", active: false },
  { id: 3, name: "John", active: true }
]

Queremos cambiar todos los usuarios que tengan:

active: true

Por:

active: false

El resultado sería:

[
  { id: 1, name: "Marc", active: false },
  { id: 2, name: "Anna", active: false },
  { id: 3, name: "John", active: false }
]


--------------------------------------------------
3. REGLAS DE TIPADO
--------------------------------------------------

- Utiliza dos generics: T y K.
- K debe ser una propiedad válida de T.
- Tanto el valor buscado como el nuevo valor deben
  tener el tipo correspondiente a la propiedad K.
- Escribe explícitamente el tipo de retorno.
- No utilices any, unknown ni as dentro de la función.


--------------------------------------------------
4. REGLAS DE INMUTABILIDAD
--------------------------------------------------

- No modifiques el array original.
- No modifiques ninguno de los objetos originales.
- Devuelve siempre un nuevo array.
- Crea una copia superficial únicamente de los objetos
  cuyo valor realmente cambie.
- Los objetos que no cambien deben conservar su
  referencia original.
- Recorre el array una sola vez utilizando map().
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
  category: "Accessories" | "Displays";
  price: number;
}

const users: User[] = [
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Anna", active: false },
  { id: 3, name: "John", active: true },
];

const products: Product[] = [
  {
    id: 10,
    name: "Keyboard",
    category: "Accessories",
    price: 79.99,
  },
  {
    id: 20,
    name: "Mouse",
    category: "Accessories",
    price: 29.99,
  },
  {
    id: 30,
    name: "Monitor",
    category: "Displays",
    price: 249.99,
  },
];

function replacePropertyValue<T, K extends keyof T>(
  list: T[],
  property: K,
  target: T[K],
  newValue: T[K],
): T[] {
  return list.map((item) => {
    if (item[property] === target && item[property] !== newValue) {
      return {
        ...item,
        [property]: newValue,
      };
    }
    return item;
  });
}

const inactiveUsers = replacePropertyValue(users, "active", true, false);

const renamedProducts = replacePropertyValue(
  products,
  "category",
  "Accessories",
  "Displays",
);

const updatedPrices = replacePropertyValue(products, "price", 29.99, 39.99);

const noMatches = replacePropertyValue(users, "name", "Peter", "David");

console.log(inactiveUsers);
console.log(renamedProducts);
console.log(updatedPrices);
console.log(noMatches);

// Comprobaciones de inmutabilidad

console.log(inactiveUsers !== users);
console.log(inactiveUsers[0] !== users[0]);
console.log(inactiveUsers[1] === users[1]);

console.log(noMatches !== users);
console.log(noMatches[0] === users[0]);

// Estos ejemplos deben producir errores de TypeScript:

// replacePropertyValue(users, "active", true, "false");

// replacePropertyValue(users, "email", "a", "b");

// replacePropertyValue(products, "category", "Accessories", "Food");

/*
--------------------------------------------------
RESULTADOS ESPERADOS
--------------------------------------------------

inactiveUsers:

[
  { id: 1, name: "Marc", active: false },
  { id: 2, name: "Anna", active: false },
  { id: 3, name: "John", active: false }
]


renamedProducts:

[
  {
    id: 10,
    name: "Keyboard",
    category: "Displays",
    price: 79.99
  },
  {
    id: 20,
    name: "Mouse",
    category: "Displays",
    price: 29.99
  },
  {
    id: 30,
    name: "Monitor",
    category: "Displays",
    price: 249.99
  }
]


updatedPrices:

[
  {
    id: 10,
    name: "Keyboard",
    category: "Accessories",
    price: 79.99
  },
  {
    id: 20,
    name: "Mouse",
    category: "Accessories",
    price: 39.99
  },
  {
    id: 30,
    name: "Monitor",
    category: "Displays",
    price: 249.99
  }
]


noMatches:

[
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Anna", active: false },
  { id: 3, name: "John", active: true }
]


COMPROBACIONES DE INMUTABILIDAD:

true
true
true
true
true
*/

/*
Explanation:
- The function declares two generic type parameters:

    <T, K extends keyof T>

- T represents the complete type of each object.

- K represents a valid property of T.

- T[K] represents the type of the value stored
  in the selected property.

- Both target and newValue must have the type T[K].
  This prevents assigning an incompatible value
  to the selected property.

- The function uses map() to create a new array
  without modifying the original array.

- For each item, it checks two conditions:

    item[property] === target
    item[property] !== newValue

- The first condition checks whether the current
  property matches the value we want to replace.

- The second condition ensures that the property
  actually needs to change.

- If both conditions are true, the spread operator
  creates a shallow copy of the object.

- The computed property name [property] dynamically
  updates the selected property with newValue.

- If the object does not need updating, the function
  returns the original object reference.

- The returned array preserves the original element
  types and references of all unchanged objects.

Time Complexity: O(n)
- map() traverses the array exactly once.
- Each element requires constant-time comparisons
  and a shallow copy if an update is needed,
  assuming objects have a bounded number of properties.

Space Complexity: O(n)
- map() always creates a new array containing n elements.
- Updated objects also require additional memory
  for their shallow copies.
- Unchanged objects retain their original references.
*/
