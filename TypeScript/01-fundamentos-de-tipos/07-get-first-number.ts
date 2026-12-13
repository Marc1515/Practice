/*
Ejercicio 7 — getFirstNumber

Crea una función llamada getFirstNumber que reciba:

- numbers: un array de números

La función debe:

- devolver el primer número del array si existe
- devolver undefined si el array está vacío

Ejemplos:

getFirstNumber([10, 20, 30]) → 10
getFirstNumber([]) → undefined

Requisitos:
- numbers debe estar tipado como un array de números.
- El tipo de retorno debe indicar que la función puede devolver
  un number o undefined.
- No uses any.
*/

function getFirstNumber(numbers: number[]): number | undefined {
  return numbers.length === 0 ? undefined : numbers[0];
}

console.log(getFirstNumber([10, 20, 30]));
console.log(getFirstNumber([]));

// Resultado esperado:
// 10
// undefined

/*
Explanation:
The function receives an array containing only numbers:

numbers: number[]

The return type is:

number | undefined

This is a union type, meaning the function can return either a number
or undefined.

The function checks whether the array is empty using:

numbers.length === 0

If the array is empty, it returns undefined.

Otherwise, it returns the first element of the array using numbers[0].

The ternary operator is useful here because the condition and both
possible results are simple.

Time Complexity: O(1)
Checking the array length and accessing the first element by index
both take constant time.

Space Complexity: O(1)
The function does not create any additional data structure whose size
depends on the input.
*/
