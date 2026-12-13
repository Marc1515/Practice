/*
Exercise 17 - userOrderSummaryPromise

Create two functions:

1. findUserPromise
2. findOrdersPromise

Use the same Promise pattern from the previous exercise.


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

- Create a new array containing only the orders
  belonging to that user.

- Resolve with that array.


-----------------------------------
Promise chain
-----------------------------------

Outside the functions:

1. Call findUserPromise(users, 1).

2. In the first .then():

   - receive the user
   - print the user
   - return findOrdersPromise using user.id

3. In the second .then():

   - receive userOrders
   - calculate the total amount spent
   - return a NEW object:

{
  orders: userOrders,
  totalOrders: number,
  totalSpent: number
}

4. In the third .then():

   - receive the summary object
   - print it

5. Use .catch() to handle errors.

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
  const ordersPromise = new Promise((resolve) => {
    setTimeout(() => {
      const userOrders = [];

      for (let i = 0; i < orders.length; i++) {
        if (orders[i].userId === userId) {
          userOrders.push(orders[i]);
        }
      }
      resolve(userOrders);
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
  { id: 104, userId: 1, product: "Monitor", price: 300 },
];

findUserPromise(users, 1)
  .then((user) => {
    console.log("USER:", user);
    return findOrdersPromise(orders, user.id);
  })
  .then((userOrders) => {
    const totalSpent = userOrders.reduce((acc, order) => {
      acc += order.price;
      return acc;
    }, 0);
    return {
      orders: userOrders,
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
  Expected result:
  
  After approximately 1 second:
  
  USER: { id: 1, name: "Marc" }
  
  After approximately another 1 second:
  
  SUMMARY: {
    orders: [
      { id: 101, userId: 1, product: "Laptop", price: 1200 },
      { id: 103, userId: 1, product: "Keyboard", price: 80 },
      { id: 104, userId: 1, product: "Monitor", price: 300 }
    ],
    totalOrders: 3,
    totalSpent: 1580
  }
  */

/*
Explanation:

The process starts with findUserPromise.

If the user exists, the Promise is resolved with the user object.

The first .then() receives that user:

.then((user) => {
  ...
});

Inside this .then(), findOrdersPromise is called using user.id:

return findOrdersPromise(orders, user.id);

Because a Promise is returned, the next .then() waits until
findOrdersPromise is resolved.

findOrdersPromise resolves with the user's orders array.

The second .then() receives that array:

.then((userOrders) => {
  ...
});

Inside this .then(), reduce() calculates the total amount spent.

The returned object contains:

- orders
- totalOrders
- totalSpent

This object is a normal value, not a Promise.

Because it is returned from the second .then(), the third .then()
receives it directly as summary.

The .catch() handles any rejection that happens anywhere before it
in the Promise chain.

Time Complexity: O(n + m)

findUserPromise may iterate through all n users.

findOrdersPromise iterates through all m orders.

reduce() iterates through the user's orders.
In the worst case, all m orders belong to the user.

O(n + m + m) simplifies to:

O(n + m)

Space Complexity: O(m)

In the worst case, all orders belong to the user, so userOrders
can contain m elements.
The summary object itself uses constant additional space.
*/
