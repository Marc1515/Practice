/*
Ejercicio 7 — getOrderSummary

Crea los types necesarios para representar:

Customer:
- id: number
- name: string

Order:
- id: number
- customer: un objeto de tipo Customer
- total: number
- isPaid: boolean

Después crea una función llamada getOrderSummary que:

- Reciba un objeto de tipo Order.
- Devuelva un string.

Si el pedido está pagado debe devolver:

"Order 101 - Marc - €250 - Paid"

Si no está pagado debe devolver:

"Order 102 - Anna - €120 - Pending"

Importante:
- Debes crear tú los types.
- El objeto customer debe estar tipado usando el type Customer.
- El parámetro de la función debe estar tipado.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

export {};

type Customer = {
  id: number;
  name: string;
};

type Order = {
  id: number;
  customer: Customer;
  total: number;
  isPaid: boolean;
};

const order1: Order = {
  id: 101,
  customer: {
    id: 1,
    name: "Marc",
  },
  total: 250,
  isPaid: true,
};

const order2: Order = {
  id: 102,
  customer: {
    id: 2,
    name: "Anna",
  },
  total: 120,
  isPaid: false,
};

function getOrderSummary(order: Order): string {
  if (!order.isPaid) {
    return `Order ${order.id} - ${order.customer.name} - €${order.total} - Pending`;
  }

  return `Order ${order.id} - ${order.customer.name} - €${order.total} - Paid`;
}

console.log(getOrderSummary(order1));
console.log(getOrderSummary(order2));

// Resultado esperado:
// Order 101 - Marc - €250 - Paid
// Order 102 - Anna - €120 - Pending

/*
Explanation:
The Customer type defines the structure of a customer object.

The Order type defines the structure of an order and contains a customer
property of type Customer.

This means that TypeScript checks not only the Order object itself, but also
the structure of the nested customer object.

The getOrderSummary function receives an Order object and explicitly
returns a string.

The function checks:

!order.isPaid

If isPaid is false, the condition becomes true and the function returns
the order information with the status "Pending".

Otherwise, the order is paid and the function returns the same information
with the status "Paid".

This exercise demonstrates how TypeScript types can be composed by using
one custom type inside another custom type.

Time Complexity: O(1)
The function performs a fixed number of property accesses and one condition,
regardless of the input size.

Space Complexity: O(1)
The function does not create any data structure whose size depends on the input.
It only returns a single string.
*/
