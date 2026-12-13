/*
Exercise 11 - loadUserSummary

Create three functions:

1. findUser
2. findOrders
3. loadUserSummary


-----------------------------------
findUser
-----------------------------------

Receives:

- an array of users
- a user id
- a success callback
- an error callback

It must wait 1 second using setTimeout.

After 1 second:

- Search for the user by id.
- If the user exists, pass it to onSuccess.
- If the user does not exist, execute onError with:
  "User not found"


-----------------------------------
findOrders
-----------------------------------

Receives:

- an array of orders
- a user id
- a callback

It must wait 1 second using setTimeout.

After 1 second:

- Create a new array containing only the orders
  belonging to that user.
- Pass that array to the callback.


-----------------------------------
loadUserSummary
-----------------------------------

Receives:

- users
- orders
- userId
- onSuccess
- onError

It must:

1. Call findUser.

2. If findUser succeeds:
   - call findOrders using the found user's id.

3. When the orders are received:
   - calculate the total amount spent by the user.
   - create a NEW object:

{
  user: {
    id,
    name
  },
  orders: [...],
  totalSpent: number
}

4. Pass the final object to onSuccess.

5. If the user does not exist, pass the error
   through onError.

Do not modify the original arrays or objects.

This exercise intentionally requires callbacks inside callbacks.
*/

function findUser(users, userId, onSuccess, onError) {
  setTimeout(() => {
    for (let i = 0; i < users.length; i++) {
      if (userId === users[i].id) {
        return onSuccess(users[i]);
      }
    }

    onError("User not found");
  }, 1000);
}

function findOrders(orders, userId, callback) {
  setTimeout(() => {
    const userOrders = [];

    for (let i = 0; i < orders.length; i++) {
      if (orders[i].userId === userId) {
        userOrders.push(orders[i]);
      }
    }

    callback(userOrders);
  }, 1000);
}

function loadUserSummary(users, orders, userId, onSuccess, onError) {
  findUser(
    users,
    userId,

    (user) => {
      findOrders(
        orders,
        user.id,

        (userOrders) => {
          let totalSpent = 0;

          for (let i = 0; i < userOrders.length; i++) {
            totalSpent += userOrders[i].price;
          }

          const result = {
            user: {
              id: user.id,
              name: user.name,
            },
            orders: userOrders,
            totalSpent: totalSpent,
          };

          onSuccess(result);
        },
      );
    },

    onError,
  );
}

function showResult(result) {
  console.log("RESULT:", result);
}

function showError(message) {
  console.log("ERROR:", message);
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

console.log("Loading summary...");

loadUserSummary(users, orders, 1, showResult, showError);

console.log("Waiting...");

/*
  Expected result:
  
  Loading summary...
  Waiting...
  
  After approximately 2 seconds:
  
  RESULT: {
    user: {
      id: 1,
      name: "Marc"
    },
    orders: [
      { id: 101, userId: 1, product: "Laptop", price: 1200 },
      { id: 103, userId: 1, product: "Keyboard", price: 80 },
      { id: 104, userId: 1, product: "Monitor", price: 300 }
    ],
    totalSpent: 1580
  }
  
  
  If you test:
  
  loadUserSummary(users, orders, 10, showResult, showError);
  
  Expected result after approximately 1 second:
  
  ERROR: User not found
  */
