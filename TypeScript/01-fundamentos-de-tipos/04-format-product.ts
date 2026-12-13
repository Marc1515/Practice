/*
Ejercicio 4 — formatProduct

Crea un tipo Product con las siguientes propiedades:

- name: string
- price: number
- discount: number opcional

Después crea una función llamada formatProduct que reciba un Product
y devuelva un string.

Si el producto tiene discount:

"Keyboard - €100 - Discount: 20%"

Si el producto no tiene discount:

"Mouse - €50 - No discount"

Requisitos:
- Crea un type Product.
- discount debe ser una propiedad opcional.
- Define explícitamente que formatProduct recibe un Product.
- Define explícitamente el tipo de retorno.
- No uses any.
*/

type Product = {
  name: string;
  price: number;
  discount?: number;
};

function formatProduct(product: Product): string {
  if (product.discount !== undefined) {
    return `${product.name} - €${product.price} - Discount: ${product.discount}%`;
  }

  return `${product.name} - €${product.price} - No discount`;
}

console.log(
  formatProduct({
    name: "Keyboard",
    price: 100,
    discount: 20,
  }),
);

console.log(
  formatProduct({
    name: "Mouse",
    price: 50,
  }),
);

// Resultado esperado:
// Keyboard - €100 - Discount: 20%
// Mouse - €50 - No discount

/*
Explanation:
The Product type defines the structure of a product.

It requires:
- name: string
- price: number

The discount property is optional:

discount?: number

The "?" means that the property may exist or may be missing.

The formatProduct function receives a Product and explicitly returns a string.

We check:

product.discount !== undefined

to know whether the optional discount property exists.

If the discount exists, the function returns the product name, price,
and discount percentage.

Otherwise, it returns the product name, price, and "No discount".

Using !== undefined is safer than checking:

if (product.discount)

because a discount of 0 would be considered false even though the
property exists.

Time Complexity: O(1)
The function performs a fixed number of operations.

Space Complexity: O(1)
The function does not create any data structure whose size depends
on the input.
*/
