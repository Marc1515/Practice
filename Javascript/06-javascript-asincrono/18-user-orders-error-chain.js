/*
Exercise 18 - userOrdersErrorChain

Create two functions:

1. findUserPromise
2. findOrdersPromise


-----------------------------------
findUserPromise
-----------------------------------

Receives:

- an array of users
- a user id

After 1 second:

- If the user exists:
  resolve with the complete user object.

- If the user does not exist:
  reject with:
  "User not found"


-----------------------------------
findOrdersPromise
-----------------------------------

Receives:

- an array of orders
- a user id

After 1 second:

1. Create a new array containing only the orders
   that belong to the user.

2. If the user has NO orders:
   reject with:
   "No orders found"

3. Otherwise:
   resolve with the user's orders.


-----------------------------------
Promise chain
-----------------------------------

Outside the functions:

1. Call findUserPromise(users, userId).

2. In the first .then():
   - receive the user
   - print:
     "USER:" followed by the user
   - return findOrdersPromise using user.id

3. In the second .then():
   - receive userOrders
   - calculate totalSpent
   - return:

{
  totalOrders: number,
  totalSpent: number
}

4. In the third .then():
   - print:
     "SUMMARY:" followed by the summary

5. Use ONE .catch() at the end to handle:
   - "User not found"
   - "No orders found"

Do NOT use async/await yet.
*/

function findUserPromise(users, userId) {
  const userPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      for (let i = 0; i < users.length; i++) {
        if (users[i].id === userId) {
          return resolve(users[i]);
        }
      }
      reject("User not found");
    }, 1000);
  });

  return userPromise;
}

function findOrdersPromise(orders, userId) {
  const ordersPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      const ordersList = [];
      for (let i = 0; i < orders.length; i++) {
        if (orders[i].userId === userId) {
          ordersList.push(orders[i]);
        }
      }
      if (ordersList.length === 0) {
        return reject("No orders found");
      }
      resolve(ordersList);
    }, 1000);
  });

  return ordersPromise;
}

const users = [
  { id: 1, name: "Marc" },
  { id: 2, name: "Anna" },
  { id: 3, name: "David" },
];

const orders = [
  { id: 101, userId: 1, product: "Laptop", price: 1200 },
  { id: 102, userId: 2, product: "Mouse", price: 25 },
  { id: 103, userId: 1, product: "Keyboard", price: 80 },
];

findUserPromise(users, 1)
  .then((user) => {
    console.log("USER:", user);
    return findOrdersPromise(orders, user.id);
  })
  .then((userOrders) => {
    const totalSpent = userOrders.reduce((acc, userOrder) => {
      acc += userOrder.price;

      return acc;
    }, 0);

    return {
      totalOrders: userOrders.length,
      totalSpent: totalSpent,
    };
  })
  .then((summary) => {
    console.log("SUMMARY:", summary);
  })
  .catch((error) => {
    console.log("ERROR:", error);
  });

/*
  Expected result with userId 1:
  
  After approximately 1 second:
  
  USER: { id: 1, name: "Marc" }
  
  After approximately another 1 second:
  
  SUMMARY: {
    totalOrders: 2,
    totalSpent: 1280
  }
  
  
  If you test with userId 3:
  
  USER: { id: 3, name: "David" }
  
  Then:
  
  ERROR: No orders found
  
  
  If you test with userId 10:
  
  ERROR: User not found
  */

/*
Explanation:

The process starts with findUserPromise.

If the user exists, the Promise is resolved with the user object.

If the user does not exist, the Promise is rejected with:

reject("User not found");

The first .then() receives the user and returns another Promise:

return findOrdersPromise(orders, user.id);

Because a Promise is returned, the next .then() waits until that Promise
is resolved or rejected.

findOrdersPromise searches for all orders belonging to the user.

If no orders are found, the Promise is rejected with:

reject("No orders found");

The return statement stops the function immediately, preventing resolve()
from being executed afterward.

If orders exist, the Promise is resolved with the orders array.

The next .then() receives userOrders and calculates totalSpent using reduce().

It returns a normal summary object containing:

- totalOrders
- totalSpent

The following .then() receives that object and prints it.

The final .catch() handles any rejection that happens earlier in the chain.

This means the same .catch() can handle:

- "User not found"
- "No orders found"

If any Promise rejects, the remaining .then() callbacks are skipped and
execution jumps directly to .catch().

Time Complexity: O(n + m)

findUserPromise may iterate through all n users.

findOrdersPromise iterates through all m orders.

reduce() iterates through the user's orders.
In the worst case, all m orders belong to the user.

O(n + m + m) simplifies to:

O(n + m)

Space Complexity: O(m)

In the worst case, all m orders belong to the user, so ordersList
can contain m elements.
*/
