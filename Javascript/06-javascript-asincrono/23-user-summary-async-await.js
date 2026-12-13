/*
Exercise 23 - userSummaryAsyncAwait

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

- Create a new array containing only the orders
  belonging to that user.

- If no orders are found:
  reject with:
  "No orders found"

- Otherwise:
  resolve with the orders array.


-----------------------------------
loadUserSummary
-----------------------------------

Create an async function called loadUserSummary that receives:

- users
- orders
- userId

Inside the function:

1. Use try/catch.

2. Inside try:

   - Use await to obtain the user.

   - Use the user's id to obtain their orders
     with another await.

   - Calculate totalSpent.

   - Create a NEW object:

{
  user: {
    id,
    name
  },
  totalOrders: number,
  totalSpent: number
}

   - Print:
     "SUMMARY:" followed by the summary.

3. Inside catch:

   - Print:
     "ERROR:" followed by the error.


Important:

- Do NOT use .then()
- Do NOT use .catch()
- Use async/await
- Use try/catch
- Use reduce() to calculate totalSpent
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
      const userOrders = [];
      for (let i = 0; i < orders.length; i++) {
        if (orders[i].userId === userId) {
          userOrders.push(orders[i]);
        }
      }
      if (userOrders.length === 0) {
        return reject("No orders found");
      }

      resolve(userOrders);
    }, 1000);
  });

  return ordersPromise;
}

async function loadUserSummary(users, orders, userId) {
  try {
    const user = await findUserPromise(users, userId);
    const userOrders = await findOrdersPromise(orders, user.id);
    const totalOrders = userOrders.length;
    const totalSpent = userOrders.reduce((acc, userOrder) => {
      acc += userOrder.price;

      return acc;
    }, 0);

    const summary = {
      user: user,
      totalOrders: totalOrders,
      totalSpent: totalSpent,
    };

    console.log("SUMMARY: ", summary);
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

loadUserSummary(users, orders, 1);

/*
  Expected result:
  
  After approximately 2 seconds:
  
  SUMMARY: {
    user: {
      id: 1,
      name: "Marc"
    },
    totalOrders: 2,
    totalSpent: 1280
  }
  
  
  If you test:
  
  loadUserSummary(users, orders, 3);
  
  Expected result:
  
  ERROR: No orders found
  
  
  If you test:
  
  loadUserSummary(users, orders, 10);
  
  Expected result:
  
  ERROR: User not found
  */

/*
Explanation:

The findUserPromise function searches for a user by id.

If the user exists, the Promise resolves with the user object.

If the user does not exist, the Promise rejects with:

"User not found"


The findOrdersPromise function searches for all orders belonging
to the selected user.

If no orders exist, the Promise rejects with:

"No orders found"

Otherwise, it resolves with the user's orders array.


The loadUserSummary function is asynchronous and uses try/catch.

First:

const user = await findUserPromise(users, userId);

The function waits until the user is found.

Then:

const userOrders = await findOrdersPromise(orders, user.id);

This operation starts after the user has been obtained because it
depends on user.id.

The number of orders is obtained with:

userOrders.length

Then reduce() iterates through the user's orders and calculates
the total amount spent.

Finally, a summary object is created containing:

- user
- totalOrders
- totalSpent

If either awaited Promise rejects, execution immediately jumps to
the catch block.

This means the same catch handles both:

- "User not found"
- "No orders found"


Time Complexity: O(n + m)

findUserPromise may iterate through all n users.

findOrdersPromise iterates through all m orders.

reduce() iterates through the user's orders.
In the worst case, all m orders belong to the user.

O(n + m + m) simplifies to:

O(n + m)


Space Complexity: O(m)

findOrdersPromise creates a new array containing the user's orders.

In the worst case, all m orders belong to the user, so the array
can contain m elements.
*/
