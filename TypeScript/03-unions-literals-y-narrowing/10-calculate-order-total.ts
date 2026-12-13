/*
Ejercicio 10 — calculateOrderTotal

Queremos calcular el precio total de un pedido que puede contener
diferentes tipos de productos.

Crea tres types:

PhysicalItem:
- type: "physical"
- name: string
- price: number
- quantity: number
- shippingCost: number

DigitalItem:
- type: "digital"
- name: string
- price: number
- quantity: number

SubscriptionItem:
- type: "subscription"
- name: string
- monthlyPrice: number
- months: number


Después crea un type OrderItem que sea la unión de los tres tipos anteriores.


Crea una función llamada calculateOrderTotal que:

- Reciba un array de OrderItem.
- Devuelva un number.
- Recorra todos los elementos y calcule su precio dependiendo de su type.


Reglas:

Si type es "physical":

(price * quantity) + shippingCost


Si type es "digital":

price * quantity


Si type es "subscription":

monthlyPrice * months


Ejemplo:

Laptop:
1000 * 1 + 20 shipping
= 1020

Game:
50 * 2
= 100

Streaming:
10 * 6 months
= 60

Total:
1020 + 100 + 60 = 1180


Importante:
- Debes crear tú todos los types.
- Usa una discriminated union basada en type.
- La función debe recibir OrderItem[].
- Usa reduce para calcular el total.
- Debes hacer narrowing antes de acceder a las propiedades específicas
  de cada tipo.
- El retorno debe estar tipado explícitamente.
- No uses any.
*/

export {};

type PhysicalItem = {
  type: "physical";
  name: string;
  price: number;
  quantity: number;
  shippingCost: number;
};

type DigitalItem = {
  type: "digital";
  name: string;
  price: number;
  quantity: number;
};

type SubscriptionItem = {
  type: "subscription";
  name: string;
  monthlyPrice: number;
  months: number;
};

type OrderItem = PhysicalItem | DigitalItem | SubscriptionItem;

const items: OrderItem[] = [
  {
    type: "physical",
    name: "Laptop",
    price: 1000,
    quantity: 1,
    shippingCost: 20,
  },
  {
    type: "digital",
    name: "Game",
    price: 50,
    quantity: 2,
  },
  {
    type: "subscription",
    name: "Streaming",
    monthlyPrice: 10,
    months: 6,
  },
];

function calculateOrderTotal(items: OrderItem[]): number {
  return items.reduce((acc, item) => {
    switch (item.type) {
      case "physical":
        return acc + item.price * item.quantity + item.shippingCost;
      case "digital":
        return acc + item.price * item.quantity;
      case "subscription":
        return acc + item.monthlyPrice * item.months;
    }
  }, 0);
}

console.log(calculateOrderTotal(items));

// Resultado esperado:
// 1180

/*
Explanation:
The OrderItem type is a discriminated union composed of:

PhysicalItem | DigitalItem | SubscriptionItem

All three types share the property:

type

with different literal values:

"physical"
"digital"
"subscription"

The calculateOrderTotal function receives an array of OrderItem
and explicitly returns a number.

The reduce method iterates through all items and accumulates the total.

Inside reduce, the switch statement checks item.type.

When type is "physical", TypeScript narrows item to PhysicalItem,
so these properties can be accessed safely:

item.price
item.quantity
item.shippingCost

The value is calculated as:

(price * quantity) + shippingCost

When type is "digital", TypeScript narrows item to DigitalItem.

The value is calculated as:

price * quantity

When type is "subscription", TypeScript narrows item to SubscriptionItem.

The value is calculated as:

monthlyPrice * months

Each calculated value is added to the accumulator.

Time Complexity: O(n)
The function iterates through the items array once.

Space Complexity: O(1)
The function only uses the accumulator and the current item reference.
No additional data structure grows with the input size.
*/
