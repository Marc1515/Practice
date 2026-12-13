/*
Ejercicio 10 — formatOrderStatus

Crea un enum llamado OrderStatus con estos valores:

- Pending
- Processing
- Shipped
- Delivered

Después crea una función llamada formatOrderStatus que reciba:

- orderId: number
- status: OrderStatus

La función debe devolver:

Si el estado es Pending:
"Order 101 is pending"

Si el estado es Processing:
"Order 101 is being processed"

Si el estado es Shipped:
"Order 101 has been shipped"

Si el estado es Delivered:
"Order 101 has been delivered"

Requisitos:
- Crea un enum llamado OrderStatus.
- status debe estar tipado como OrderStatus.
- Define explícitamente el tipo de retorno.
- No uses any.
*/

enum OrderStatus {
  Pending,
  Processing,
  Shipped,
  Delivered,
}

function formatOrderStatus(orderId: number, status: OrderStatus): string {
  switch (status) {
    case OrderStatus.Pending:
      return `Order ${orderId} is pending`;
    case OrderStatus.Processing:
      return `Order ${orderId} is being processed`;
    case OrderStatus.Shipped:
      return `Order ${orderId} has been shipped`;
    case OrderStatus.Delivered:
      return `Order ${orderId} has been delivered`;
  }
}

console.log(formatOrderStatus(101, OrderStatus.Pending));
console.log(formatOrderStatus(102, OrderStatus.Processing));
console.log(formatOrderStatus(103, OrderStatus.Shipped));
console.log(formatOrderStatus(104, OrderStatus.Delivered));

// Resultado esperado:
// Order 101 is pending
// Order 102 is being processed
// Order 103 has been shipped
// Order 104 has been delivered

/*
Explanation:
The OrderStatus enum defines a controlled set of possible order states:

- Pending
- Processing
- Shipped
- Delivered

The formatOrderStatus function receives:
- orderId: number
- status: OrderStatus

Because status can only represent one of the values from OrderStatus,
a switch statement is a clear way to handle each possible state.

Each case compares status with a specific enum member, such as:

OrderStatus.Pending

Enums are useful when a value belongs to a predefined set of named
options.

Compared with several if / else if conditions, a switch can be easier
to read when the same variable is compared against multiple fixed values.

Time Complexity: O(1)
The number of possible enum cases is fixed, so the function performs
a constant amount of work.

Space Complexity: O(1)
The function does not create any data structure whose size depends
on the input.
*/
