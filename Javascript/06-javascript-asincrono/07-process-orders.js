/*
Exercise 07 - processOrders

Create a function called processOrders that receives:

- an array of order objects
- a callback function

The function must wait 1 second using setTimeout.

After 1 second:

1. Create a new array.

2. Each order in the new array must contain:
   - the original id
   - the original product
   - the original quantity
   - the original price
   - a new property called total

3. The total must be calculated as:

   quantity * price

4. Pass the new array to the callback.

The original orders array must NOT be modified.
The callback will be responsible for printing the result.
*/

function processOrders(orders, callback) {
  setTimeout(() => {
    const ordersWithTotal = [];
    for (let i = 0; i < orders.length; i++) {
      ordersWithTotal.push({
        id: orders[i].id,
        product: orders[i].product,
        quantity: orders[i].quantity,
        price: orders[i].price,
        total: orders[i].quantity * orders[i].price,
      });
    }

    callback(ordersWithTotal);
  }, 1000);
}

function showOrders(orders) {
  console.log(orders);
}

const orders = [
  { id: 1, product: "Laptop", quantity: 2, price: 1000 },
  { id: 2, product: "Mouse", quantity: 3, price: 25 },
  { id: 3, product: "Keyboard", quantity: 1, price: 80 },
];

console.log("Processing orders...");

processOrders(orders, showOrders);

console.log("Waiting...");

/*
  Expected result:
  
  Processing orders...
  Waiting...
  
  After approximately 1 second:
  
  [
    {
      id: 1,
      product: "Laptop",
      quantity: 2,
      price: 1000,
      total: 2000
    },
    {
      id: 2,
      product: "Mouse",
      quantity: 3,
      price: 25,
      total: 75
    },
    {
      id: 3,
      product: "Keyboard",
      quantity: 1,
      price: 80,
      total: 80
    }
  ]
  */

/*
Explanation:

The processOrders function receives an array of orders and a callback function.

setTimeout delays the processing for approximately 1 second.

Inside setTimeout, a new empty array called ordersWithTotal is created.

Then, a for loop iterates through every order.

For each order, a new object is created containing the original properties:

- id
- product
- quantity
- price

A new property called total is also added:

total = quantity * price

Each new object is pushed into ordersWithTotal.

The original orders array is not modified because new objects are created
and stored in a new array.

Finally, the new array is passed to the callback:

callback(ordersWithTotal);

Time Complexity: O(n)
The function iterates through all n orders once.

Space Complexity: O(n)
A new array containing n new order objects is created.
*/
