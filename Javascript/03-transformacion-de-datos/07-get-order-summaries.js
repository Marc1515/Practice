/*
Exercise 7 — Get Order Summaries

Create a function called getOrderSummaries that receives an array of orders.

Each order contains an array of items.

Return a new array where each order becomes an object containing:
- id: the order ID
- customer: the customer name
- totalItems: total quantity of units purchased
- totalPrice: total price of the order

The price of each item must be multiplied by its quantity.

Do not modify the original array.

Example:

[
  {
    id: 1,
    customer: "Marc",
    items: [
      { name: "Mouse", price: 25, quantity: 2 },
      { name: "Keyboard", price: 80, quantity: 1 }
    ]
  }
]

Should become:

[
  {
    id: 1,
    customer: "Marc",
    totalItems: 3,
    totalPrice: 130
  }
]
*/

function getOrderSummaries(orders) {
  return orders.map((order) => {
    const totalItemsAndPrice = order.items.reduce(
      (acc, item) => {
        acc.totalItems += item.quantity;
        acc.totalPrice += item.quantity * item.price;

        return acc;
      },
      {
        totalItems: 0,
        totalPrice: 0,
      },
    );

    return {
      id: order.id,
      customer: order.customer,
      totalItems: totalItemsAndPrice.totalItems,
      totalPrice: totalItemsAndPrice.totalPrice,
    };
  });
}

console.log(
  getOrderSummaries([
    {
      id: 1,
      customer: "Marc",
      items: [
        { name: "Mouse", price: 25, quantity: 2 },
        { name: "Keyboard", price: 80, quantity: 1 },
      ],
    },
    {
      id: 2,
      customer: "Anna",
      items: [
        { name: "Monitor", price: 250, quantity: 2 },
        { name: "Webcam", price: 60, quantity: 1 },
      ],
    },
    {
      id: 3,
      customer: "John",
      items: [
        { name: "Headphones", price: 120, quantity: 1 },
        { name: "Mouse", price: 25, quantity: 3 },
        { name: "USB Cable", price: 10, quantity: 2 },
      ],
    },
  ]),
);

/*
  Expected result:
  
  [
    {
      id: 1,
      customer: "Marc",
      totalItems: 3,
      totalPrice: 130
    },
    {
      id: 2,
      customer: "Anna",
      totalItems: 3,
      totalPrice: 560
    },
    {
      id: 3,
      customer: "John",
      totalItems: 6,
      totalPrice: 215
    }
  ]
  */

/*   Explanation:
The function uses map() to transform each order into a summary object.

For each order, a single reduce() iterates through all its items.

The accumulator is an object containing totalItems and totalPrice. During each iteration, the item's quantity is added to totalItems, and the item's price multiplied by its quantity is added to totalPrice.

This allows both values to be calculated in a single pass through the items array.

Time Complexity: O(n × m)
Where n is the number of orders and m is the average number of items per order.

More precisely, it can be expressed as O(n + t), where t is the total number of items across all orders.

Space Complexity: O(n)
A new summary object is created for each order. */
