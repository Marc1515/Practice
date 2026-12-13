/*
Ejercicio 2 — calculateTotalPrice

Crea una función llamada calculateTotalPrice que reciba:

- prices: un array que solo puede contener números

La función debe devolver la suma total de todos los precios.

Requisitos:
- Define explícitamente el tipo del parámetro prices.
- Define explícitamente el tipo de retorno.
- No uses any.

Ejemplos:

calculateTotalPrice([10, 20, 30]);
calculateTotalPrice([5.5, 10, 2.5]);
*/

function calculateTotalPrice(numbers: number[]): number {
  let total: number = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }

  return total;
}

console.log(calculateTotalPrice([10, 20, 30]));
console.log(calculateTotalPrice([5.5, 10, 2.5]));

// Resultado esperado:
// 60
// 18

/*
Explanation:
The function receives a parameter called numbers typed as number[].

number[] means that the array can only contain numbers.

A variable called total is initialized with 0 and typed as number.

The for loop iterates through the entire array and adds each value
to total.

Finally, the function returns the accumulated total.

TypeScript prevents us from passing values of another type inside
the array, for example:

calculateTotalPrice([10, "20", 30]);

This would produce a TypeScript error because "20" is a string.

Time Complexity: O(n)
The function iterates through all elements of the array once.

Space Complexity: O(1)
Only the total variable and loop counter are used, regardless of
the size of the input array.
*/
