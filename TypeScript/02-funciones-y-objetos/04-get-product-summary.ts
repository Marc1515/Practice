/*
Ejercicio 4 — getProductSummary

Crea un type llamado Product con estas propiedades:

- id: number
- name: string
- price: number
- discount: number opcional

Después crea una función llamada getProductSummary que:

- Reciba un objeto de tipo Product.
- Devuelva un string.
- Si el producto tiene discount, calcula el precio final aplicando ese porcentaje.
- Si no tiene discount, usa directamente el precio original.

Ejemplos:

Mouse:
price = 50
discount = 20

Precio final:
50 * (1 - 20 / 100) = 40

Debe devolver:
"Mouse - €40"

Keyboard:
price = 80
no tiene discount

Debe devolver:
"Keyboard - €80"

Importante:
- La propiedad discount debe ser opcional dentro del type Product.
- El parámetro debe estar tipado como Product.
- El retorno debe estar tipado explícitamente.
- No uses any.
- No modifiques el objeto recibido.
*/

export {};

type Product = {
  id: number;
  name: string;
  price: number;
  discount?: number;
};

const product1: Product = {
  id: 1,
  name: "Mouse",
  price: 50,
  discount: 20,
};

const product2: Product = {
  id: 2,
  name: "Keyboard",
  price: 80,
};

function getProductSummary(product: Product): string {
  const { name, price, discount } = product;

  if (discount !== undefined) {
    const discountApplied = price * (1 - discount / 100);
    return `${name} - €${discountApplied}`;
  }

  return `${name} - €${price}`;
}

console.log(getProductSummary(product1));
console.log(getProductSummary(product2));

// Resultado esperado:
// Mouse - €40
// Keyboard - €80

/*
Explanation:
The Product type defines the structure of a product object.

The discount property is optional:

discount?: number

This means that a Product can exist with or without a discount value.

The getProductSummary function receives a Product object and explicitly
returns a string.

Inside the function, destructuring is used to extract name, price,
and discount from the product.

Because discount is optional, its type is effectively:

number | undefined

The condition:

discount !== undefined

checks whether the product actually has a discount before performing
the calculation.

If a discount exists, the final price is calculated using:

price * (1 - discount / 100)

If there is no discount, the original price is used.

Checking against undefined is important because a discount of 0 is still
a valid number.

Time Complexity: O(1)
The function performs a fixed number of operations regardless of the input size.

Space Complexity: O(1)
The function only creates a fixed number of local variables, so the amount
of additional memory does not grow with the input.
*/
