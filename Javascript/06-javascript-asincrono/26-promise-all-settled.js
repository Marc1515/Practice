/*
Exercise 26 - promiseAllSettled

Create two functions:

1. getProfilePromise
2. getOrdersPromise


-----------------------------------
getProfilePromise
-----------------------------------

Receives:

- a user id

After 1 second:

- If userId <= 0:
  reject with:
  "Invalid user id"

- Otherwise resolve with:

{
  id: userId,
  name: "Marc"
}


-----------------------------------
getOrdersPromise
-----------------------------------

Receives:

- a user id

After 1 second:

- If userId === 1:
  reject with:
  "Orders service unavailable"

- Otherwise resolve with:

[
  { id: 101, userId: userId, product: "Keyboard" }
]


-----------------------------------
loadUserData
-----------------------------------

Create an async function called loadUserData that receives:

- userId

Inside the function:

1. Use Promise.allSettled() to execute both Promises in parallel.

2. Use array destructuring to store the two results in:

- profileResult
- ordersResult

3. Print:

"PROFILE RESULT:" followed by profileResult

4. Print:

"ORDERS RESULT:" followed by ordersResult


Important:

- Use async/await
- Use Promise.allSettled()
- Do NOT use Promise.all()
- Do NOT use .then()
- Do NOT use .catch()

The purpose of this exercise is to observe the structure returned
by Promise.allSettled().
*/

function getProfilePromise(userId) {
  const userPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId <= 0) {
        return reject("Invalid user id");
      }
      const profile = {
        id: userId,
        name: "Marc",
      };

      resolve(profile);
    }, 1000);
  });
  return userPromise;
}

function getOrdersPromise(userId) {
  const ordersPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      const orders = [];
      if (userId === 1) {
        return reject("Orders service unavailable");
      }

      const order = {
        id: 101,
        userId: userId,
        product: "Keyboard",
      };

      orders.push(order);

      resolve(orders);
    }, 1000);
  });
  return ordersPromise;
}

async function loadUserData(userId) {
  const [profileResult, ordersResult] = await Promise.allSettled([
    getProfilePromise(userId),
    getOrdersPromise(userId),
  ]);

  console.log("PROFILE RESULT:", profileResult);
  console.log("ORDERS RESULT:", ordersResult);
}

loadUserData(1);

/*
  Expected result after approximately 1 second:
  
  PROFILE RESULT: {
    status: "fulfilled",
    value: {
      id: 1,
      name: "Marc"
    }
  }
  
  ORDERS RESULT: {
    status: "rejected",
    reason: "Orders service unavailable"
  }
  */

/*
Explanation:

The getProfilePromise function returns a Promise.

If userId is invalid, the Promise is rejected with:

"Invalid user id"

Otherwise, it resolves with a profile object.


The getOrdersPromise function also returns a Promise.

If userId is 1, it rejects with:

"Orders service unavailable"

Otherwise, it resolves with an array of orders.


Inside loadUserData, Promise.allSettled() executes both Promises in parallel:

const [profileResult, ordersResult] = await Promise.allSettled([
  getProfilePromise(userId),
  getOrdersPromise(userId),
]);

Promise.allSettled() waits until ALL Promises have finished,
regardless of whether they resolve or reject.

For a resolved Promise, the result has this structure:

{
  status: "fulfilled",
  value: resolvedValue
}

For a rejected Promise, the result has this structure:

{
  status: "rejected",
  reason: rejectedValue
}

Unlike Promise.all(), Promise.allSettled() does not reject just because
one of its Promises fails.

This makes it useful when we want to know the result of every operation,
even if some operations fail.

Time Complexity: O(1)

Both operations perform a constant amount of work and run in parallel.

Space Complexity: O(1)

Only a fixed number of result objects are created.
*/
