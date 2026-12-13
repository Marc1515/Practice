/*
Ejercicio 25 — createLabeledItem

Queremos crear una función genérica que reciba un dato
y una etiqueta, y los devuelva juntos en un objeto.

El dato y la etiqueta pueden tener tipos diferentes.


1. INTERFAZ

Crea una interfaz genérica llamada LabeledItem.

Debe aceptar dos generics:

T: el tipo del dato.
L: el tipo de la etiqueta.

Debe tener estas propiedades:

- item: el dato recibido.
- label: la etiqueta recibida.


2. FUNCIÓN

Crea una función llamada createLabeledItem.

Debe recibir:

- item: un dato de tipo T.
- label: una etiqueta de tipo L.

Debe devolver un LabeledItem<T, L>.


3. RESTRICCIONES

- Utiliza dos generics en la interfaz y la función.
- Escribe explícitamente el tipo de retorno.
- No utilices any ni unknown.
- No necesitas utilizar métodos de arrays.
*/

export {};

interface User {
  id: number;
  name: string;
}

interface LabeledItem<T, L> {
  item: T;
  label: L;
}

function createLabeledItem<T, L>(item: T, label: L): LabeledItem<T, L> {
  return {
    item,
    label,
  };
}

const result1 = createLabeledItem(25, "age");

const result2 = createLabeledItem({ id: 1, name: "Marc" }, "admin");

const result3 = createLabeledItem("Available", true);

console.log(result1);
console.log(result2);
console.log(result3);

/*
RESULTADOS ESPERADOS

result1:
{
  item: 25,
  label: "age"
}

result2:
{
  item: { id: 1, name: "Marc" },
  label: "admin"
}

result3:
{
  item: "Available",
  label: true
}


TIPOS ESPERADOS

result1:
LabeledItem<number, string>

result2:
LabeledItem<{ id: number; name: string }, string>

result3:
LabeledItem<string, boolean>
*/

/*
Explanation:
- LabeledItem<T, L> is a generic interface with two
  independent type parameters.

- T represents the type of the item.
- L represents the type of the label.

- The interface contains:
    item: T
    label: L

- createLabeledItem<T, L>() receives two values and
  returns an object implementing LabeledItem<T, L>.

- TypeScript automatically infers both generic types
  from the arguments provided.

Example:

    createLabeledItem(25, "age")

TypeScript infers:

    T = number
    L = string

Return type:

    LabeledItem<number, string>

- Both generic parameters are independent, allowing
  the function to work with any combination of types.

- The function creates a new object containing the
  original item and label.

- If item is an object, its original reference is
  preserved rather than creating a copy.

Time Complexity: O(1)
- The function performs a fixed number of operations,
  regardless of the types or sizes of its arguments.

Space Complexity: O(1)
- The function creates a single object with two
  properties.
- It does not copy the input values or objects.
*/
