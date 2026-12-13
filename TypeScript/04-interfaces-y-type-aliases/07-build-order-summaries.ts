/*
Ejercicio 7 — buildOrderSummaries

Una tienda online necesita transformar sus pedidos internos en objetos
resumidos que pueda mostrar el frontend.

Este es el ejercicio final del Bloque 4.


--------------------------------------------------
CUSTOMER
--------------------------------------------------

Cada customer tiene:

- readonly id: number
- name: string
- email: string


--------------------------------------------------
ORDER ITEM
--------------------------------------------------

Cada producto de un pedido tiene:

- readonly productId: number
- name: string
- price: number
- quantity: number


--------------------------------------------------
DELIVERY
--------------------------------------------------

Un pedido puede tener uno de dos tipos de entrega.


HOME DELIVERY

- type: "home"
- address: string
- deliveryFee: number


STORE PICKUP

- type: "pickup"
- storeName: string


--------------------------------------------------
PAYMENT
--------------------------------------------------

Un pedido puede utilizar uno de tres métodos de pago.


CARD

- method: "card"
- lastFourDigits: string


PAYPAL

- method: "paypal"
- email: string


CASH

- method: "cash"


--------------------------------------------------
ORDER
--------------------------------------------------

Cada pedido tiene:

- readonly id: number
- customer
- items
- delivery
- payment
- status

status solo puede ser:

- "pending"
- "paid"
- "shipped"
- "completed"


--------------------------------------------------
ORDER SUMMARY
--------------------------------------------------

Cada pedido procesado debe terminar con esta estructura:

{
  orderId: number;
  customerName: string;
  status: ...;
  totalItems: number;
  subtotal: number;
  deliveryCost: number;
  total: number;
  deliveryDescription: string;
  paymentDescription: string;
}


--------------------------------------------------
REGLAS
--------------------------------------------------

subtotal:

Suma:

price * quantity

de todos los productos del pedido.


totalItems:

Debe representar la cantidad TOTAL de unidades.

Ejemplo:

[
  { quantity: 2 },
  { quantity: 3 }
]

totalItems = 5


deliveryCost:

Si delivery.type === "home":

deliveryFee

Si delivery.type === "pickup":

0


total:

subtotal + deliveryCost


--------------------------------------------------
DELIVERY DESCRIPTION
--------------------------------------------------

Si es home:

"Home delivery - 10 Main Street"

Si es pickup:

"Pickup - Dublin Store"


--------------------------------------------------
PAYMENT DESCRIPTION
--------------------------------------------------

Card:

"Card ending in 4242"

PayPal:

"PayPal - marc@example.com"

Cash:

"Cash"


--------------------------------------------------
FUNCIÓN
--------------------------------------------------

Crea:

buildOrderSummaries(orders: Order[]): OrderSummary[]


La función debe:

- Procesar todos los pedidos.
- Crear un OrderSummary por cada pedido.
- No modificar orders.
- No modificar los objetos originales.
- Utilizar narrowing para delivery.
- Utilizar narrowing para payment.
- Calcular subtotal y totalItems recorriendo items.
- Devolver un array nuevo.


--------------------------------------------------
IMPORTANTE
--------------------------------------------------

Esta vez tú decides cómo modelar:

- interfaces
- type aliases
- extends
- union types
- composición

No necesitas utilizar todas las herramientas si no tienen sentido.

Quiero que elijas tú qué usar según el tipo de dato.


No uses:

- any
- as
- sort()
- toSorted()


Puedes usar:

- map()
- reduce()
- switch
- if


Intenta:

- Evitar lógica duplicada.
- No recorrer items más veces de las necesarias.
- Mantener cada discriminated union correctamente tipada.


--------------------------------------------------
DATOS DE PRUEBA
--------------------------------------------------
*/

export {};

interface Customer {
  readonly id: number;
  name: string;
  email: string;
}

interface OrderItem {
  readonly productId: number;
  name: string;
  price: number;
  quantity: number;
}

interface HomeDelivery {
  type: "home";
  address: string;
  deliveryFee: number;
}

interface StorePickUp {
  type: "pickup";
  storeName: string;
}

type Delivery = HomeDelivery | StorePickUp;

interface CardPayment {
  method: "card";
  lastFourDigits: string;
}

interface PaypalPayment {
  method: "paypal";
  email: string;
}

interface CashPayment {
  method: "cash";
}

type Payment = CardPayment | PaypalPayment | CashPayment;

type Status = "pending" | "paid" | "shipped" | "completed";

interface Order {
  readonly id: number;
  customer: Customer;
  items: OrderItem[];
  delivery: Delivery;
  payment: Payment;
  status: Status;
}

interface OrderSummary {
  orderId: number;
  customerName: string;
  status: Status;
  totalItems: number;
  subtotal: number;
  deliveryCost: number;
  total: number;
  deliveryDescription: string;
  paymentDescription: string;
}

const orders: Order[] = [
  {
    id: 101,
    customer: {
      id: 1,
      name: "Marc",
      email: "marc@example.com",
    },
    items: [
      {
        productId: 1,
        name: "Keyboard",
        price: 80,
        quantity: 1,
      },
      {
        productId: 2,
        name: "Mouse",
        price: 30,
        quantity: 2,
      },
    ],
    delivery: {
      type: "home",
      address: "10 Main Street",
      deliveryFee: 8,
    },
    payment: {
      method: "card",
      lastFourDigits: "4242",
    },
    status: "paid",
  },

  {
    id: 102,
    customer: {
      id: 2,
      name: "Anna",
      email: "anna@example.com",
    },
    items: [
      {
        productId: 3,
        name: "Monitor",
        price: 250,
        quantity: 1,
      },
    ],
    delivery: {
      type: "pickup",
      storeName: "Dublin Store",
    },
    payment: {
      method: "paypal",
      email: "anna@example.com",
    },
    status: "completed",
  },

  {
    id: 103,
    customer: {
      id: 3,
      name: "John",
      email: "john@example.com",
    },
    items: [
      {
        productId: 4,
        name: "USB Cable",
        price: 10,
        quantity: 3,
      },
    ],
    delivery: {
      type: "home",
      address: "25 River Road",
      deliveryFee: 5,
    },
    payment: {
      method: "cash",
    },
    status: "pending",
  },
];

function buildOrderSummaries(orders: Order[]): OrderSummary[] {
  return orders.map((order) => {
    const totalItemsAndSubtotal = order.items.reduce(
      (acc, item) => {
        acc.totalItems += item.quantity;
        acc.subtotal += item.price * item.quantity;

        return acc;
      },
      { totalItems: 0, subtotal: 0 },
    );

    const { totalItems, subtotal } = totalItemsAndSubtotal;

    let deliveryCost = 0;
    let deliveryDescription = "";

    if (order.delivery.type === "home") {
      deliveryCost = order.delivery.deliveryFee;
      deliveryDescription = `Home delivery - ${order.delivery.address}`;
    } else {
      deliveryDescription = `Pickup - ${order.delivery.storeName}`;
    }

    const total = subtotal + deliveryCost;

    let paymentDescription = "";
    switch (order.payment.method) {
      case "card":
        paymentDescription = `Card ending in ${order.payment.lastFourDigits}`;
        break;

      case "paypal":
        paymentDescription = `PayPal - ${order.payment.email}`;
        break;

      case "cash":
        paymentDescription = "Cash";
        break;
    }

    return {
      orderId: order.id,
      customerName: order.customer.name,
      status: order.status,
      totalItems,
      subtotal,
      deliveryCost,
      total,
      deliveryDescription,
      paymentDescription,
    };
  });
}

console.log(buildOrderSummaries(orders));

/*
Resultado esperado:

[
  {
    orderId: 101,
    customerName: "Marc",
    status: "paid",
    totalItems: 3,
    subtotal: 140,
    deliveryCost: 8,
    total: 148,
    deliveryDescription: "Home delivery - 10 Main Street",
    paymentDescription: "Card ending in 4242"
  },

  {
    orderId: 102,
    customerName: "Anna",
    status: "completed",
    totalItems: 1,
    subtotal: 250,
    deliveryCost: 0,
    total: 250,
    deliveryDescription: "Pickup - Dublin Store",
    paymentDescription: "PayPal - anna@example.com"
  },

  {
    orderId: 103,
    customerName: "John",
    status: "pending",
    totalItems: 3,
    subtotal: 30,
    deliveryCost: 5,
    total: 35,
    deliveryDescription: "Home delivery - 25 River Road",
    paymentDescription: "Cash"
  }
]
*/

/*
Explanation:
- Customer and OrderItem are modeled with interfaces because they describe
  object structures.

- HomeDelivery and StorePickUp are separate interfaces because each delivery
  type has different properties.

- Delivery is a union type:

    HomeDelivery | StorePickUp

- The type property acts as the discriminant for Delivery.

- CardPayment, PaypalPayment, and CashPayment are separate interfaces because
  each payment method contains different information.

- Payment is another discriminated union:

    CardPayment | PaypalPayment | CashPayment

- Status is defined as a string literal union:

    "pending" | "paid" | "shipped" | "completed"

  This prevents invalid order statuses from being assigned.

- Order uses composition by combining:

    Customer
    OrderItem[]
    Delivery
    Payment
    Status

- buildOrderSummaries uses map() because every Order is transformed into
  exactly one OrderSummary.

- For every order, reduce() traverses the items array once and calculates
  two values at the same time:

    totalItems
    subtotal

- totalItems represents the total number of product units:

    totalItems += item.quantity

- subtotal represents the total price before delivery:

    subtotal += item.price * item.quantity

- Both values are calculated in the same reduce(), avoiding two separate
  traversals of the items array.

- Delivery narrowing is performed using:

    order.delivery.type

- If delivery.type is "home", TypeScript knows that delivery is a
  HomeDelivery, so these properties are available:

    deliveryFee
    address

- Otherwise, TypeScript knows that delivery is StorePickUp, so storeName
  is available.

- deliveryCost is 0 for store pickup and deliveryFee for home delivery.

- total is calculated as:

    subtotal + deliveryCost

- Payment narrowing is performed using:

    order.payment.method

- In each switch case, TypeScript knows the exact payment interface:

    "card"
      -> CardPayment
      -> lastFourDigits

    "paypal"
      -> PaypalPayment
      -> email

    "cash"
      -> CashPayment

- paymentDescription is generated according to the payment method.

- The original orders array is never modified.

- The original Order objects and their nested structures are also not modified.

- map() creates a completely new OrderSummary[].

Time Complexity: O(n + m)
- map() traverses all orders once.
- For every order, reduce() traverses its items once.
- If n is the number of orders and m is the total number of items across
  all orders, the total time complexity is O(n + m).

Space Complexity: O(n)
- map() creates one new OrderSummary for every order.
- The reduce accumulator for each order has constant size.
- Therefore, the returned array grows with the number of orders.
*/
