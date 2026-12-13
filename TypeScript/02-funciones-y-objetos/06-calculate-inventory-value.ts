/*
Ejercicio 6 — calculateInventoryValue

Crea un type llamado Product con estas propiedades:

- id: number
- name: string
- price: number
- quantity: number

Después crea una función llamada calculateInventoryValue que:

- Reciba un array de productos.
- Devuelva un number.
- Calcule el valor total del inventario.

El valor de cada producto es:

price * quantity

Después debes sumar el valor de todos los productos.

Ejemplo:

Mouse:
50 * 2 = 100

Keyboard:
80 * 3 = 240

Monitor:
200 * 1 = 200

Total:
100 + 240 + 200 = 540

Importante:
- Debes crear tú el type Product.
- El parámetro de la función debe estar correctamente tipado como un array de Product.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

export {};

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

const products: Product[] = [
  {
    id: 1,
    name: "Mouse",
    price: 50,
    quantity: 2,
  },
  {
    id: 2,
    name: "Keyboard",
    price: 80,
    quantity: 3,
  },
  {
    id: 3,
    name: "Monitor",
    price: 200,
    quantity: 1,
  },
];

function calculateInventoryValue(products: Product[]): number {
  const total = products.reduce((acc, product) => {
    return acc + product.price * product.quantity;
  }, 0);

  return total;
}

console.log(calculateInventoryValue(products));

// Resultado esperado:
// 540
