/*
Exercise 15 - processOrderPromise

Create a function called processOrderPromise that receives:

- an order object

The function must return a Promise.

The order object contains:

- product
- price
- quantity
- stock

Inside the Promise:

1. Wait 1 second using setTimeout.

2. Check if the requested quantity is greater than the available stock.

3. If quantity > stock:
   - reject the Promise with:
     "Not enough stock"

4. Otherwise:
   - create a NEW object containing:
     - product
     - quantity
     - total
     - remainingStock

5. total must be:

   price * quantity

6. remainingStock must be:

   stock - quantity

7. Resolve the Promise with the new object.

The original order object must NOT be modified.

Outside the function:

- Use .then() to print the successful result
- Use .catch() to print the error

Do not use async/await yet.
*/

function processOrderPromise(order) {
  const orderPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (order.quantity <= order.stock) {
        resolve({
          product: order.product,
          quantity: order.quantity,
          total: order.quantity * order.price,
          remainingStock: order.stock - order.quantity,
        });
      } else {
        reject("Not enough stock");
      }
    }, 1000);
  });
  return orderPromise;
}

const order = {
  product: "Keyboard",
  price: 80,
  quantity: 2,
  stock: 5,
};

console.log("Processing order...");

processOrderPromise(order)
  .then((result) => {
    console.log("SUCCESS:", result);
  })
  .catch((error) => {
    console.log("ERROR:", error);
  });

console.log("Waiting...");

/*
  Expected result:
  
  Processing order...
  Waiting...
  
  After approximately 1 second:
  
  SUCCESS: {
    product: "Keyboard",
    quantity: 2,
    total: 160,
    remainingStock: 3
  }
  
  
  If you test:
  
  const order = {
    product: "Keyboard",
    price: 80,
    quantity: 7,
    stock: 5,
  };
  
  Expected result:
  
  ERROR: Not enough stock
  */

/*
Explanation:

The processOrderPromise function receives an order object and returns a Promise.

Inside the Promise, setTimeout delays the operation for approximately 1 second.

After the delay, the function checks whether there is enough stock:

order.quantity <= order.stock

If there is enough stock, the Promise is resolved with a new object containing:

- product
- quantity
- total
- remainingStock

The total is calculated with:

order.quantity * order.price

The remaining stock is calculated with:

order.stock - order.quantity

The original order object is not modified because a new object is created.

If there is not enough stock, the Promise is rejected with:

reject("Not enough stock");

The resolved result can be handled with .then():

processOrderPromise(order).then((result) => {
  ...
});

The rejected result can be handled with .catch():

processOrderPromise(order).catch((error) => {
  ...
});

Time Complexity: O(1)
The function performs a constant number of operations.

Space Complexity: O(1)
Only one new object with a fixed number of properties is created.
*/
