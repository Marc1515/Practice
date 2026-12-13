/*
Exercise 10 - fetchUserOrders

Create a function called fetchUserOrders that receives:

- an array of users
- an array of orders
- a user id
- a success callback
- an error callback

The function must wait 1 second using setTimeout.

After 1 second:

1. Search for the user whose id matches the received id.

2. If the user does NOT exist:
   - execute the error callback
   - pass the message:
     "User not found"
   - stop the function

3. If the user exists:
   - create a new array containing only the orders
     that belong to that user

4. Pass a NEW object to the success callback with:

{
  user: {
    id,
    name
  },
  orders: [...]
}

The original users array, orders array, and their objects
must NOT be modified.

The function must NOT print anything itself.
*/

function fetchUserOrders(users, orders, userId, onSuccess, onError) {
  setTimeout(() => {
    let userTargeted = null;
    const ordersUser = [];

    for (let i = 0; i < users.length; i++) {
      if (users[i].id === userId) {
        userTargeted = users[i];
        break;
      }
    }

    if (!userTargeted) {
      onError("User not found");
      return;
    }

    for (let i = 0; i < orders.length; i++) {
      if (orders[i].userId === userId) {
        ordersUser.push(orders[i]);
      }
    }

    const result = {
      user: {
        id: userTargeted.id,
        name: userTargeted.name,
      },
      orders: ordersUser,
    };

    onSuccess(result);
  }, 1000);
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
  { id: 104, userId: 3, product: "Monitor", price: 300 },
];

console.log("Loading user orders...");

fetchUserOrders(users, orders, 1, showResult, showError);

console.log("Waiting...");

/*
  Expected result:
  
  Loading user orders...
  Waiting...
  
  After approximately 1 second:
  
  RESULT: {
    user: {
      id: 1,
      name: "Marc"
    },
    orders: [
      { id: 101, userId: 1, product: "Laptop", price: 1200 },
      { id: 103, userId: 1, product: "Keyboard", price: 80 }
    ]
  }
  
  
  If you test:
  
  fetchUserOrders(users, orders, 10, showResult, showError);
  
  Expected result:
  
  ERROR: User not found
  */
