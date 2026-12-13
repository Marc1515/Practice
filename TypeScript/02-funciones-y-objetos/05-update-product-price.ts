/*
Ejercicio 5 — updateProductPrice

Crea un type llamado Product con estas propiedades:

- id: number y debe ser readonly
- name: string
- price: number

Después crea una función llamada updateProductPrice que:

- Reciba un objeto de tipo Product.
- Reciba un segundo parámetro newPrice de tipo number.
- Devuelva un nuevo objeto de tipo Product.
- El nuevo objeto debe conservar el mismo id y name.
- La propiedad price debe contener newPrice.
- No debes modificar directamente el producto original.

Importante:
- Usa readonly en la propiedad id.
- Los parámetros deben estar tipados explícitamente.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

export {};

type Product = {
  readonly id: number;
  name: string;
  price: number;
};

const product = {
  id: 1,
  name: "Monitor",
  price: 250,
};

function updateProductPrice(product: Product, newPrice: number): Product {
  const updatedProduct: Product = {
    id: product.id,
    name: product.name,
    price: newPrice,
  };

  return updatedProduct;
}

const updatedProduct = updateProductPrice(product, 220);

console.log(updatedProduct);
console.log(product);

// Resultado esperado:
// { id: 1, name: "Monitor", price: 220 }
// { id: 1, name: "Monitor", price: 250 }

/*
Explanation:
The Product type defines the structure of a product object.

The id property is marked as readonly:

readonly id: number

This means that the id cannot be reassigned after the object has been created.

The updateProductPrice function receives:
- product: an object of type Product
- newPrice: a number

The function explicitly returns a Product.

Inside the function, a new Product object is created.
It keeps the original id and name, but replaces price with newPrice.

The original product is not modified.

The readonly modifier helps protect properties that should not change during
the lifetime of an object, such as identifiers.

Time Complexity: O(1)
The function performs a fixed number of operations regardless of the input size.

Space Complexity: O(1)
The function creates one new object with a fixed number of properties.
*/
