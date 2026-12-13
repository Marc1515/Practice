/*
Ejercicio 17 — updateNameById

Queremos crear una función genérica que actualice el nombre
de un elemento buscando por su id.

La función debe funcionar con cualquier objeto que tenga
como mínimo:

- id: number
- name: string


--------------------------------------------------
FUNCIÓN
--------------------------------------------------

Crea una función genérica llamada:

updateNameById

Debe recibir:

1. Un array de objetos de tipo T.
2. Un id de tipo number.
3. Un nuevo nombre de tipo string.

Debe devolver un array de tipo T[].


--------------------------------------------------
REGLAS
--------------------------------------------------

- Busca el elemento cuyo id coincida.
- Si lo encuentra, actualiza su propiedad name.
- No modifiques el objeto original.
- No modifiques el array original.
- Devuelve siempre un array nuevo.

IMPORTANTE:

A diferencia del ejercicio 16, solo debes crear
un nuevo objeto cuando su id coincida y su nombre
sea diferente del nuevo nombre.

Los demás objetos deben conservar su referencia original.

Si el id no existe, devuelve un array nuevo,
pero manteniendo las referencias de todos sus objetos.

Si el nombre ya es el mismo, no crees una copia
innecesaria de ese objeto.


--------------------------------------------------
DATOS DE PRUEBA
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
];

function updateNameById<T extends { id: number; name: string }>(
  list: T[],
  target: number,
  value: string,
): T[] {
  return list.map((item) => {
    if (target === item.id && value !== item.name) {
      const newItem = {
        ...item,
      };
      newItem.name = value;
      return newItem;
    }

    return item;
  });
}

// Descomenta estas pruebas cuando la tengas.

const updatedUsers = updateNameById(users, 2, "Laura");

const updatedProducts = updateNameById(products, 10, "Mechanical Keyboard");

const notFound = updateNameById(users, 999, "Peter");

const sameName = updateNameById(users, 1, "Marc");

console.log(updatedUsers);
console.log(updatedProducts);
console.log(notFound);
console.log(sameName);

/*
RESULTADOS ESPERADOS

updatedUsers:

[
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Laura", active: false },
  { id: 3, name: "John", active: true }
]


updatedProducts:

[
  { id: 10, name: "Mechanical Keyboard", price: 79.99 },
  { id: 20, name: "Mouse", price: 29.99 }
]


--------------------------------------------------
COMPROBACIONES DE REFERENCIAS
--------------------------------------------------

// El array siempre debe ser nuevo.

console.log(updatedUsers === users);
// false


// El objeto que ha cambiado debe ser nuevo.

console.log(updatedUsers[1] === users[1]);
// false


// Los objetos que no han cambiado mantienen su referencia.

console.log(updatedUsers[0] === users[0]);
// true

console.log(updatedUsers[2] === users[2]);
// true


// Si el nombre ya coincide, no debe copiarse el objeto.

console.log(sameName[0] === users[0]);
// true


// El array original mantiene sus datos.

console.log(users[1].name);
// "Anna"


--------------------------------------------------
RESTRICCIONES
--------------------------------------------------

- Utiliza un único generic T.
- Restringe T para exigir id: number y name: string.
- Escribe explícitamente el tipo de retorno.
- Usa map() y el operador spread.
- No uses any, unknown ni as.
- No modifiques los objetos originales.
- Conserva todas las propiedades de cada objeto.
*/

/*
Explanation:
- The function declares a generic type parameter T.

- T is constrained using:

    T extends { id: number; name: string }

  This allows the function to work with any object type
  containing at least an id and a name.

- The function receives:
    list: T[]
    target: number
    value: string

  And returns:
    T[]

- map() creates a new array by iterating over each element.

- During each iteration, two conditions are checked:
    1. The item's id matches the target.
    2. The new name is different from the current name.

- If both conditions are true, the spread operator
  creates a shallow copy of the original object.

- The name property is updated on the new object,
  leaving the original object unchanged.

- If the conditions are false, the original object
  reference is returned without creating a copy.

- This approach preserves references for unchanged
  objects while creating new objects for updated items.

- If the target does not exist, a new array containing
  the original object references is returned.

- The original array and its objects are never modified.

- This pattern is useful in React because it preserves
  object identity for unchanged elements, helping
  avoid unnecessary updates.

Time Complexity: O(n)
- map() traverses the entire array once.
- Each element requires constant-time comparisons.
- Assuming fixed-size objects, copying a modified
  object also takes constant time.

Space Complexity: O(n)
- map() creates a new array containing n elements.
- Additional shallow copies are created only for
  modified objects.
- In the worst case, every object may be copied.
*/
