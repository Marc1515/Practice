/*
Ejercicio 9 — getOrderTotal

Crea los types necesarios para representar:

Product:
- id: number
- name: string
- price: number

OrderItem:
- product: Product
- quantity: number

Order:
- id: number
- items: array de OrderItem

Después crea una función llamada getOrderTotal que:

- Reciba un objeto de tipo Order.
- Devuelva un number.
- Calcule el total del pedido sumando:

product.price * quantity

para cada item del pedido.

Importante:
- Debes crear tú todos los types.
- Debes reutilizar Product dentro de OrderItem.
- Debes reutilizar OrderItem dentro de Order.
- El parámetro debe estar tipado como Order.
- El retorno debe estar tipado explícitamente como number.
- No uses any.
*/

export {};

type Product = {
  id: number;
  name: string;
  price: number;
};

type OrderItem = {
  product: Product;
  quantity: number;
};

type Order = {
  id: number;
  items: OrderItem[];
};

const order: Order = {
  id: 101,
  items: [
    {
      product: {
        id: 1,
        name: "Mouse",
        price: 50,
      },
      quantity: 2,
    },
    {
      product: {
        id: 2,
        name: "Keyboard",
        price: 80,
      },
      quantity: 1,
    },
  ],
};

function getOrderTotal(order: Order): number {
  return order.items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0,
  );
}

console.log(getOrderTotal(order));

// Resultado esperado:
// 180
