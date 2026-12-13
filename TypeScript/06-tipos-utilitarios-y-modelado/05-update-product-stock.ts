/*
BLOQUE 6 — EJERCICIO 5: updateProductStock

Crea un tipo ReadonlyProduct utilizando Readonly.

Implementa una función que reciba un producto
de solo lectura y un nuevo valor para su stock.

Requisitos:
1. Utilizar Readonly<Product>.
2. Recibir un producto y el nuevo stock.
3. Devolver un nuevo objeto de tipo Product.
4. Mantener todas las propiedades excepto stock.
5. No modificar el producto original.
6. Declarar explícitamente el tipo de retorno.
*/

export {};

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

type ReadonlyProduct = Readonly<Product>;

function updateProductStock(
  product: ReadonlyProduct,
  newStock: number,
): Product {
  return {
    ...product,
    stock: newStock,
  };
}

const product: ReadonlyProduct = {
  id: 1,
  name: "Keyboard",
  price: 100,
  stock: 20,
};

console.log(updateProductStock(product, 35));

console.log(updateProductStock(product, 0));

console.log(product);

/*
RESULTADOS ESPERADOS:

{
  id: 1,
  name: "Keyboard",
  price: 100,
  stock: 35
}

{
  id: 1,
  name: "Keyboard",
  price: 100,
  stock: 0
}

{
  id: 1,
  name: "Keyboard",
  price: 100,
  stock: 20
}
*/

/*
EXPLICACIÓN:

1. Readonly<Product> crea un tipo que convierte todas
   las propiedades de Product en solo lectura.

2. La función recibe un producto de tipo
   ReadonlyProduct y el nuevo valor del stock.

3. Utilizamos el operador spread (...product) para
   copiar todas las propiedades originales en un
   nuevo objeto.

4. Sobrescribimos la propiedad stock con el valor
   recibido en newStock.

5. El orden es importante: stock aparece después
   del spread, por lo que prevalece el nuevo valor.

6. La función devuelve un nuevo objeto Product
   sin modificar el producto original.

TIME COMPLEXITY: O(n)
- El operador spread copia las propiedades del producto.
- n representa el número de propiedades del objeto.
- Como Product tiene un número fijo de propiedades,
  en este ejercicio la complejidad es O(1).

SPACE COMPLEXITY: O(n)
- Creamos un nuevo objeto con las propiedades del producto.
- El espacio depende del número de propiedades copiadas.
- Para este Product de tamaño fijo, el coste es O(1).
*/
