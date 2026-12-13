/*
Ejercicio 16 — calculateFinalPrice

Crea una función llamada calculateFinalPrice que reciba:

- price: number
- discount: number opcional
- tax: number con valor por defecto 21

La función debe:

1. Calcular el precio después de aplicar el descuento.
   - Si discount no existe, utilizar el precio original.

2. Calcular el impuesto sobre el precio después del descuento.

3. Devolver el precio final.

Ejemplos:

calculateFinalPrice(100, 20)
- Precio después del descuento: 80
- IVA 21%: 16.8
- Resultado: 96.8

calculateFinalPrice(100, undefined, 10)
- No hay descuento.
- IVA 10%: 10
- Resultado: 110

Requisitos:
- price debe ser number.
- discount debe ser opcional.
- tax debe ser number y tener 21 como valor por defecto.
- El retorno debe estar tipado explícitamente como number.
- Las variables internas NO deben tener anotaciones de tipo:
  deja que TypeScript infiera sus tipos.
- No uses any.
*/

function calculateFinalPrice(
  price: number,
  discount?: number,
  tax: number = 21,
): number {
  let discountApplied = 0;
  if (discount !== undefined) {
    discountApplied = price * (1 - discount / 100);
  } else {
    discountApplied = price;
  }

  return Number((discountApplied * (1 + tax / 100)).toFixed(2));
}

console.log(calculateFinalPrice(100, 20));
console.log(calculateFinalPrice(100, undefined, 10));
console.log(calculateFinalPrice(50));

// Resultado esperado:
// 96.8
// 110
// 60.5

/*
Explanation:
The function receives:

- price: number
- discount?: number
- tax: number with a default value of 21

The discount parameter is optional.

If a discount exists, the function calculates the price after applying
the discount.

If no discount is provided, the original price is used.

TypeScript automatically infers that discountApplied is a number,
so an explicit type annotation is not necessary.

Finally, the tax percentage is applied to the discounted price and
the final price is returned.

This exercise demonstrates type inference: TypeScript can determine
the types of internal variables from the values assigned to them.

Time Complexity: O(1)
The function performs a fixed number of arithmetic operations.

Space Complexity: O(1)
The function uses only a fixed number of variables regardless of
the input.
*/
