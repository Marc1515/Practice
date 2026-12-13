/*
Exercise 16 - userOrdersPromiseChain

Create two functions:

1. findUserPromise
2. findOrdersPromise


-----------------------------------
findUserPromise
-----------------------------------

Receives:

- an array of users
- a user id

It must return a Promise.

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

It must return a Promise.

After 1 second:

- Create a new array containing only the orders
  belonging to that user.

- Resolve the Promise with that array.


-----------------------------------
Promise chaining
-----------------------------------

Outside the functions:

1. Call findUserPromise(users, 1).

2. In the first .then():
   - receive the user
   - print:
     "USER:" followed by the user

   - call findOrdersPromise using user.id
   - IMPORTANT: return that Promise

3. In the second .then():
   - receive the user's orders
   - print:
     "ORDERS:" followed by the orders

4. Use .catch() to handle any error.

Do NOT use async/await yet.
*/

function findUserPromise(users, userId) {
  const userPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      for (let i = 0; i < users.length; i++) {
        if (userId === users[i].id) {
          return resolve(users[i]);
        }
      }
      reject("User not found");
    }, 1000);
  });
  return userPromise;
}

function findOrdersPromise(orders, userId) {
  const orderPromise = new Promise((resolve) => {
    setTimeout(() => {
      let userOrders = [];
      for (let i = 0; i < orders.length; i++) {
        if (userId === orders[i].userId) {
          userOrders.push(orders[i]);
        }
      }
      resolve(userOrders);
    }, 1000);
  });

  return orderPromise;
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
    console.log("ORDERS:", userOrders);
  })
  .catch((error) => {
    console.log("ERROR:", error);
  });

/*
    Expected result:
    
    After approximately 1 second:
    
    USER: { id: 1, name: "Marc" }
    
    After approximately another 1 second:
    
    ORDERS: [
      { id: 101, userId: 1, product: "Laptop", price: 1200 },
      { id: 103, userId: 1, product: "Keyboard", price: 80 }
    ]
    
    
    If you test with userId 10:
    
    ERROR: User not found
    
    findOrdersPromise should NOT run if findUserPromise rejects.
    */

/*
Explanation:

The first function, findUserPromise, searches for a user by id.

If the user is found, the Promise is resolved with the user object:

resolve(users[i]);

If the user is not found, the Promise is rejected with:

reject("User not found");

The first .then() receives the resolved user:

.then((user) => {
  ...
});

Inside that .then(), findOrdersPromise is called using the found user's id:

return findOrdersPromise(orders, user.id);

This function returns another Promise.

Because that Promise is returned from the first .then(), the next .then()
waits until findOrdersPromise is resolved.

findOrdersPromise resolves with:

resolve(userOrders);

Therefore, the second .then() receives the user's orders:

.then((userOrders) => {
  ...
});

The .catch() handles any rejection that happens in the Promise chain.

Time Complexity: O(n + m)
findUserPromise may iterate through all n users.
findOrdersPromise iterates through all m orders.

Space Complexity: O(m)
In the worst case, all orders belong to the user, so userOrders can contain m elements.
*/
