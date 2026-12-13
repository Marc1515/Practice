/*
Ejercicio 24 — getUniquePropertyValues

Queremos crear una función genérica que extraiga todos
los valores únicos de una propiedad de un array de objetos.

Por ejemplo, si tenemos varios productos y algunos
pertenecen a la misma categoría, queremos obtener una
lista de categorías sin duplicados.


--------------------------------------------------
1. INTERFAZ GENÉRICA
--------------------------------------------------

Crea una interfaz genérica llamada UniqueResult<V>.

Debe contener:

- values: Un array de elementos de tipo V.
- totalUnique: El número de valores únicos obtenidos.


--------------------------------------------------
2. FUNCIÓN
--------------------------------------------------

Nombre: getUniquePropertyValues

Debe recibir:

1. Un array de objetos de tipo T.
2. Una propiedad válida de T.

Debe devolver un UniqueResult con el tipo correspondiente
a los valores de la propiedad seleccionada.


--------------------------------------------------
3. REGLAS
--------------------------------------------------

- Utiliza dos generics: T y K.
- K debe estar restringido a las propiedades de T.
- Utiliza T[K] para determinar el tipo de los valores.
- Utiliza la interfaz genérica UniqueResult<V>.
- Escribe explícitamente el tipo de retorno.
- Conserva el orden de la primera aparición de cada valor.
- No modifiques el array ni los objetos originales.
- No utilices any, unknown ni as.
- Recorre el array una sola vez.

Puedes utilizar Set para comprobar qué valores ya
han aparecido.

Para este ejercicio, todas las propiedades seleccionadas
contendrán valores primitivos: string, number o boolean.


--------------------------------------------------
4. DATOS DE PRUEBA
--------------------------------------------------
*/

export {};

interface User {
  id: number;
  name: string;
  department: "IT" | "HR" | "Sales";
  active: boolean;
}

interface Product {
  id: number;
  name: string;
  category: "Accessories" | "Displays";
}

interface MixedItem {
  id: number;
  value: string | number;
}

const users: User[] = [
  { id: 1, name: "Marc", department: "IT", active: true },
  { id: 2, name: "Anna", department: "HR", active: false },
  { id: 3, name: "John", department: "IT", active: true },
  { id: 4, name: "Laura", department: "Sales", active: true },
  { id: 5, name: "David", department: "HR", active: false },
];

const products: Product[] = [
  { id: 10, name: "Keyboard", category: "Accessories" },
  { id: 20, name: "Mouse", category: "Accessories" },
  { id: 30, name: "Monitor", category: "Displays" },
];

const mixedItems: MixedItem[] = [
  { id: 1, value: "Marc" },
  { id: 2, value: 34 },
  { id: 3, value: "Anna" },
  { id: 4, value: 34 },
  { id: 5, value: "Marc" },
  { id: 6, value: 25 },
];

interface UniqueResult<V> {
  values: V[];
  totalUnique: number;
}

function getUniquePropertyValues<T, K extends keyof T>(
  list: T[],
  property: K,
): UniqueResult<T[K]> {
  const propertiesList = [...new Set(list.map((item) => item[property]))];

  return {
    values: propertiesList,
    totalUnique: propertiesList.length,
  };
}

const departments = getUniquePropertyValues(users, "department");

const statuses = getUniquePropertyValues(users, "active");

const categories = getUniquePropertyValues(products, "category");

const mixedValues = getUniquePropertyValues(mixedItems, "value");

const emptyResult = getUniquePropertyValues([] as User[], "department");

console.log(departments);
console.log(statuses);
console.log(categories);
console.log(mixedValues);
console.log(emptyResult);

/*
--------------------------------------------------
RESULTADOS ESPERADOS
--------------------------------------------------

departments:

{
  values: ["IT", "HR", "Sales"],
  totalUnique: 3
}


statuses:

{
  values: [true, false],
  totalUnique: 2
}


categories:

{
  values: ["Accessories", "Displays"],
  totalUnique: 2
}


mixedValues:

{
  values: ["Marc", 34, "Anna", 25],
  totalUnique: 4
}


emptyResult:

{
  values: [],
  totalUnique: 0
}


--------------------------------------------------
TIPOS QUE DEBE INFERIR TYPESCRIPT
--------------------------------------------------

departments:
UniqueResult<"IT" | "HR" | "Sales">

statuses:
UniqueResult<boolean>

categories:
UniqueResult<"Accessories" | "Displays">

mixedValues:
UniqueResult<string | number>

emptyResult:
UniqueResult<"IT" | "HR" | "Sales">


--------------------------------------------------
CASOS INVÁLIDOS
--------------------------------------------------

// Deben producir errores de TypeScript:

// getUniquePropertyValues(users, "email");

// getUniquePropertyValues(products, "price");
*/
