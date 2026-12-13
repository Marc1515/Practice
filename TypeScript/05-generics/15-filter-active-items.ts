/*
Ejercicio 15 — filterActiveItems

Queremos crear una función genérica que filtre elementos activos
de diferentes colecciones.

La función debe funcionar con cualquier tipo de objeto,
siempre que tenga una propiedad:

active: boolean


--------------------------------------------------
1. FUNCIÓN
--------------------------------------------------

Crea una función genérica llamada:

filterActiveItems

Debe:

- Recibir un array de objetos.
- Aceptar únicamente objetos que tengan active: boolean.
- Devolver un nuevo array que contenga solo los objetos activos.
- Conservar el tipo completo de cada objeto.
- No modificar el array original.


--------------------------------------------------
2. DATOS DE PRUEBA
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
  {
    id: 103,
    title: "Dashboard",
    budget: 3000,
    active: true,
  },
];

const empty: User[] = [];

function filterActiveItems<T extends { active: boolean }>(list: T[]): T[] {
  return list.filter((item) => item.active);
}

// Escribe aquí tu función.

// Descomenta estas llamadas cuando tengas la función.

const activeUsers = filterActiveItems(users);
const activeProjects = filterActiveItems(projects);
const emptyResult = filterActiveItems(empty);

console.log(activeUsers);
console.log(activeProjects);
console.log(emptyResult);

/*
--------------------------------------------------
RESULTADOS ESPERADOS
--------------------------------------------------

activeUsers:

[
  { id: 1, name: "Marc", active: true },
  { id: 3, name: "John", active: true }
]


activeProjects:

[
  {
    id: 101,
    title: "Website",
    budget: 5000,
    active: true
  },
  {
    id: 103,
    title: "Dashboard",
    budget: 3000,
    active: true
  }
]


emptyResult:

[]


--------------------------------------------------
TIPOS QUE DEBERÍA INFERIR TYPESCRIPT
--------------------------------------------------

activeUsers:
User[]

activeProjects:
Project[]

emptyResult:
User[]


--------------------------------------------------
CASO INVÁLIDO
--------------------------------------------------

const categories = [
  { id: 1, name: "Electronics" },
  { id: 2, name: "Clothing" }
];

// Esto debería producir un error de TypeScript:
//
// filterActiveItems(categories);
//
// Porque los objetos no contienen active: boolean.


--------------------------------------------------
RESTRICCIONES
--------------------------------------------------

- Usa un único generic T.
- Restringe T para exigir active: boolean.
- Escribe explícitamente el tipo de retorno.
- Conserva todas las propiedades de cada objeto.
- Utiliza filter().
- No uses any, unknown ni as.
- No modifiques el array original.
*/

/*
Explanation:
- The function declares a generic type parameter T.

- T is constrained using:

    T extends { active: boolean }

  This means that T can represent any object type, as long as
  it contains an active property of type boolean.

- The parameter list: T[] represents an array of objects
  that satisfy this constraint.

- The return type T[] preserves the complete original
  object type, including all its other properties.

Examples:

    filterActiveItems(users)
    -> User[]

    filterActiveItems(projects)
    -> Project[]

- filter() iterates over the array and keeps only elements
  for which item.active is true.

- An empty array returns an empty array without errors.

- filter() creates a new array, so the original array
  is not modified.

- The returned array contains references to the original
  objects. The objects themselves are not copied.

Time Complexity: O(n)
- filter() traverses the entire input array once.
- Each element requires a constant-time boolean check.

Space Complexity: O(n)
- filter() creates a new array containing the matching elements.
- In the worst case, every element is active, so the new
  array contains n elements.
*/
