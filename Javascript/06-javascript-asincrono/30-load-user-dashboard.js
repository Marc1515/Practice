/*
Exercise 30 - loadUserDashboard

Create four functions:

1. findUserPromise
2. getProfilePromise
3. getOrdersPromise
4. loadUserDashboard


-----------------------------------
findUserPromise
-----------------------------------

Receives:

- an array of users
- a user id

After 1 second:

- If the user exists:
  resolve with the user.

- If the user does not exist:
  reject with:
  "User not found"


-----------------------------------
getProfilePromise
-----------------------------------

Receives:

- a user id

After 1 second resolve with:

{
  userId,
  country: "Ireland",
  plan: "Premium"
}


-----------------------------------
getOrdersPromise
-----------------------------------

Receives:

- an array of orders
- a user id

After 1 second:

- Create a new array containing only the orders
  belonging to the user.

- Resolve with that array.


-----------------------------------
loadUserDashboard
-----------------------------------

Create an async function called loadUserDashboard that receives:

- users
- orders
- userId

Inside the function:

1. Use try/catch.

2. First, find the user using await.

IMPORTANT:
The next operations require the user to exist,
so findUserPromise must finish first.

3. Once the user exists, get:

- the profile
- the orders

These two operations do NOT depend on each other.

Run them in parallel using Promise.all().

4. Use array destructuring to store:

- profile
- userOrders

5. Calculate totalSpent from userOrders.

6. Create a NEW object:

{
  user: {
    id,
    name
  },
  profile,
  orders: userOrders,
  totalSpent
}

7. Print:

"DASHBOARD:" followed by the final object.

8. If any required operation fails:
   print:

"ERROR:" followed by the error.


Important:

- Use async/await
- Use try/catch
- Use Promise.all()
- Use destructuring
- Use reduce() for totalSpent
- Do NOT use .then()
- Do NOT use .catch()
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

function getProfilePromise(userId) {
  const profilePromise = new Promise((resolve) => {
    setTimeout(() => {
      const profile = {
        userId,
        country: "Ireland",
        plan: "Premium",
      };
      resolve(profile);
    }, 1000);
  });

  return profilePromise;
}

function getOrdersPromise(orders, userId) {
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

async function loadUserDashboard(users, orders, userId) {
  try {
    const user = await findUserPromise(users, userId);
    const [profile, userOrders] = await Promise.all([
      getProfilePromise(user.id),
      getOrdersPromise(orders, user.id),
    ]);
    const totalSpent = userOrders.reduce((acc, userOrder) => {
      acc += userOrder.price;
      return acc;
    }, 0);

    const dashboard = {
      user: {
        id: user.id,
        name: user.name,
      },
      profile,
      orders: userOrders,
      totalSpent,
    };

    console.log("DASHBOARD: ", dashboard);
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
  { id: 104, userId: 1, product: "Monitor", price: 300 },
];

loadUserDashboard(users, orders, 1);

/*
  Expected result after approximately 2 seconds:
  
  DASHBOARD: {
    user: {
      id: 1,
      name: "Marc"
    },
    profile: {
      userId: 1,
      country: "Ireland",
      plan: "Premium"
    },
    orders: [
      { id: 101, userId: 1, product: "Laptop", price: 1200 },
      { id: 103, userId: 1, product: "Keyboard", price: 80 },
      { id: 104, userId: 1, product: "Monitor", price: 300 }
    ],
    totalSpent: 1580
  }
  
  
  If you test:
  
  loadUserDashboard(users, orders, 10);
  
  Expected result after approximately 1 second:
  
  ERROR: User not found
  */

/*
Explanation:

The loadUserDashboard function combines sequential and parallel
asynchronous operations.

First, findUserPromise searches for the requested user:

const user = await findUserPromise(users, userId);

This operation must finish first because the following operations
need the user's id.

findUserPromise returns the complete user object.
This makes the function reusable because different consumers can
decide which user properties they need.

Once the user exists, getProfilePromise and getOrdersPromise can run
at the same time because neither operation depends on the other:

const [profile, userOrders] = await Promise.all([
  getProfilePromise(user.id),
  getOrdersPromise(orders, user.id),
]);

Promise.all runs both asynchronous operations in parallel and waits
until both are resolved.

Array destructuring stores the results directly in:

profile
userOrders

Then reduce() calculates the total amount spent by the user.

Finally, the dashboard object is created.

Only the required user properties are selected:

user: {
  id: user.id,
  name: user.name
}

This means findUserPromise can return the complete user, while
loadUserDashboard decides which properties belong in its final result.

If findUserPromise or any Promise inside Promise.all rejects,
execution jumps directly to the catch block.

Time Complexity: O(n + m)

findUserPromise may iterate through all n users.

getOrdersPromise iterates through all m orders.

reduce() iterates through the user's orders.
In the worst case, all m orders belong to the user.

O(n + m + m) simplifies to O(n + m).

Space Complexity: O(m)

getOrdersPromise creates a new array containing the user's orders.

In the worst case, all m orders belong to the user, so the array
can contain m elements.
*/
