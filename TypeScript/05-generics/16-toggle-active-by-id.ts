/*
Ejercicio 16 — toggleActiveById

Queremos crear una función genérica que cambie el estado
active de un elemento buscando por su id.

La función debe funcionar con cualquier tipo de objeto
que tenga, como mínimo:

- id: number
- active: boolean


--------------------------------------------------
FUNCIÓN
--------------------------------------------------

Crea una función genérica llamada:

toggleActiveById

Debe recibir:

1. Un array de objetos de tipo T.
2. Un id de tipo number.

Debe devolver un nuevo array de tipo T[].

REGLAS:

- Busca el elemento cuyo id coincida.
- Invierte su propiedad active:
    true  -> false
    false -> true

- Los demás elementos mantienen sus valores.
- El array original NO debe modificarse.
- TODOS los objetos del array resultante deben ser copias
  superficiales de los objetos originales.
- Si no existe el id, devuelve igualmente un array nuevo
  con copias de todos los objetos.
- Si el array está vacío, devuelve [].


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

interface Project {
  id: number;
  title: string;
  budget: number;
  active: boolean;
}

const users: User[] = [
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Anna", active: false },
  { id: 3, name: "John", active: true },
];

const projects: Project[] = [
  {
    id: 101,
    title: "Website",
    budget: 5000,
    active: true,
  },
  {
    id: 102,
    title: "Mobile App",
    budget: 10000,
    active: false,
  },
];

const updatedUsers = toggleActiveById(users, 2);
const updatedProjects = toggleActiveById(projects, 101);
const notFound = toggleActiveById(users, 999);

function toggleActiveById<T extends { id: number; active: boolean }>(
  list: T[],
  target: number,
): T[] {
  return list.map((item) => {
    const newItem = {
      ...item,
    };

    if (newItem.id === target) {
      newItem.active = !newItem.active;
    }
    return newItem;
  });
}

console.log(updatedUsers);
console.log(updatedProjects);
console.log(notFound);

/*
RESULTADOS ESPERADOS:

updatedUsers:

[
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Anna", active: true },
  { id: 3, name: "John", active: true }
]


updatedProjects:

[
  {
    id: 101,
    title: "Website",
    budget: 5000,
    active: false
  },
  {
    id: 102,
    title: "Mobile App",
    budget: 10000,
    active: false
  }
]


notFound:

[
  { id: 1, name: "Marc", active: true },
  { id: 2, name: "Anna", active: false },
  { id: 3, name: "John", active: true }
]


--------------------------------------------------
COMPROBACIONES DE INMUTABILIDAD
--------------------------------------------------

console.log(updatedUsers === users);
// false

console.log(updatedUsers[0] === users[0]);
// false

console.log(updatedUsers[1] === users[1]);
// false

console.log(users[1].active);
// false


--------------------------------------------------
RESTRICCIONES
--------------------------------------------------

- Utiliza un único generic T.
- Restringe T para exigir id y active.
- Escribe explícitamente el tipo de retorno.
- Conserva todas las propiedades originales.
- Usa map() y el operador spread.
- No uses any, unknown ni as.
- No utilices structuredClone().
- No modifiques los objetos originales.
*/

/*
Explanation:
- The function declares a generic type parameter T.

- T is constrained using:

    T extends { id: number; active: boolean }

  This means T can represent any object type containing
  at least these two properties.

- The function receives:
    list: T[]
    target: number

  And returns:
    T[]

- map() iterates over the original array and creates
  a new array.

- During each iteration, the spread operator creates
  a shallow copy of the current object:

    const newItem = { ...item };

- The copied object's id is compared with the target.

- If both ids match, the active property is inverted:

    newItem.active = !newItem.active;

- The ! operator converts true to false and false to true.

- The function returns newItem, preserving all the
  properties of the original object.

- Every object is copied, even if its id does not match.

- If the target id does not exist, a new array containing
  copies of all the original objects is returned.

- If the input array is empty, map() returns [].

- The original array and its top-level objects
  are never modified.

- The copies are shallow, so nested objects would
  still share references with the original objects.

Time Complexity: O(n)
- map() traverses the entire input array once.
- For each element, the spread operator copies its
  enumerable properties.
- Assuming objects have a fixed number of properties,
  the overall time complexity is O(n).

Space Complexity: O(n)
- map() creates a new array.
- Every element is also copied into a new object.
- Assuming fixed-size objects, additional memory
  grows linearly with the number of elements.
*/
