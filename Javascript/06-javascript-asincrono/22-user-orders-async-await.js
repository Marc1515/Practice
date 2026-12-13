/*
Exercise 22 - userOrdersAsyncAwait

Create two functions:

1. findUserPromise
2. findOrdersPromise


-----------------------------------
findUserPromise
-----------------------------------

Receives:

- an array of users
- a user id

The function must return a Promise.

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

The function must return a Promise.

After 1 second:

- Create a new array containing only the orders
  belonging to that user.

- Resolve with the orders array.


-----------------------------------
loadUserOrders
-----------------------------------

Create an async function called loadUserOrders that receives:

- users
- orders
- userId

Inside loadUserOrders:

1. Use try/catch.

2. Inside try:

   - Use await with findUserPromise.
   - Store the result in a variable called user.
   - Print:
     "USER:" followed by user.

   - Then use await with findOrdersPromise,
     passing the id of the user found.

   - Store the result in a variable called userOrders.
   - Print:
     "ORDERS:" followed by userOrders.

3. Inside catch:

   - Print:
     "ERROR:" followed by the error.


Important:

- Do NOT use .then()
- Do NOT use .catch()
- Use async/await
- The second Promise depends on the result of the first one.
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

async function loadUserOrders(users, orders, userId) {
  try {
    const user = await findUserPromise(users, userId);
    console.log("USER: ", user);
    const userOrders = await findOrdersPromise(orders, user.id);
    console.log("ORDERS: ", userOrders);
  } catch (error) {
    console.log("ERROR: ", error);
  }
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

console.log("Loading data...");

loadUserOrders(users, orders, 1);

console.log("Waiting...");

/*
  Expected result:
  
  Loading data...
  Waiting...
  
  After approximately 1 second:
  
  USER: { id: 1, name: "Marc" }
  
  After approximately another 1 second:
  
  ORDERS: [
    { id: 101, userId: 1, product: "Laptop", price: 1200 },
    { id: 103, userId: 1, product: "Keyboard", price: 80 }
  ]
  
  
  If you test:
  
  loadUserOrders(users, orders, 10);
  
  Expected result:
  
  ERROR: User not found
  */

/*
Explanation:

The findUserPromise function searches for a user by id.

If the user exists, the Promise is resolved with the complete user object.

If the user does not exist, the Promise is rejected with:

reject("User not found");

The findOrdersPromise function receives a user id and resolves with
all orders that belong to that user.

The loadUserOrders function is declared with async, so await can be used inside it.

Inside the try block, the first asynchronous operation is:

const user = await findUserPromise(users, userId);

await pauses the execution of loadUserOrders until findUserPromise finishes.

If it resolves successfully, the resolved user object is stored in:

user

Then the second asynchronous operation starts:

const userOrders = await findOrdersPromise(orders, user.id);

This second operation depends on the result of the first one because
user.id is needed to search for the orders.

await again pauses loadUserOrders until findOrdersPromise resolves.

The resolved orders array is stored in:

userOrders

If any awaited Promise rejects, execution immediately jumps to the catch block.

This means one try/catch can handle errors from any awaited Promise inside
the try block.

Time Complexity: O(n + m)

findUserPromise may iterate through all n users.

findOrdersPromise iterates through all m orders.

Space Complexity: O(m)

In the worst case, all m orders belong to the selected user, so the new
userOrders array can contain m elements.
*/
