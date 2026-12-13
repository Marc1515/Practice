/*
Ejercicio 5 — formatCoordinate

Crea una función llamada formatCoordinate que reciba una coordenada
representada mediante una tupla.

La tupla debe contener exactamente:

- primer valor: number
- segundo valor: number
- tercer valor: string

Ejemplo:

[41.3851, 2.1734, "Barcelona"]

La función debe devolver:

"Barcelona: 41.3851, 2.1734"

Requisitos:
- El parámetro debe estar tipado como una tupla.
- No uses un array genérico como (number | string)[].
- Define explícitamente el tipo de retorno.
- No uses any.
*/

function formatCoordinate(tupla: [number, number, string]): string {
  return `${tupla[2]}: ${tupla[0]}, ${tupla[1]}`;
}

console.log(formatCoordinate([41.3851, 2.1734, "Barcelona"]));

console.log(formatCoordinate([53.3498, -6.2603, "Dublin"]));

// Resultado esperado:
// Barcelona: 41.3851, 2.1734
// Dublin: 53.3498, -6.2603

/*
Explanation:
The function receives a tuple with the type:

[number, number, string]

This means that the tuple must contain exactly three values in this order:

- Position 0: number
- Position 1: number
- Position 2: string

The function accesses each position using its index and returns a formatted
string containing the city name followed by its coordinates.

Unlike a normal array, a tuple allows TypeScript to know the exact type
of each position.

For example:

[number, number, string]

is different from:

(number | string)[]

The second type allows any number of elements in any order, while the
tuple defines a specific structure.

Time Complexity: O(1)
The function accesses three fixed positions and performs a fixed number
of operations.

Space Complexity: O(1)
The function does not create any data structure whose size depends
on the input.
*/
