/*
Exercise 8 — Get Users With Order Total

Create a function called getUsersWithOrderTotal that receives:
- an array of users
- an array of orders

Each order contains a userId that identifies the user who made the order.

Return a new array where each user contains:
- id
- name
- totalOrders: number of orders made by the user
- totalSpent: total amount spent by the user

Users with no orders must still appear with:
- totalOrders: 0
- totalSpent: 0

Do not modify the original arrays.

Example:

users:
[
  { id: 1, name: "Marc" },
  { id: 2, name: "Anna" }
]

orders:
[
  { id: 101, userId: 1, total: 100 },
  { id: 102, userId: 1, total: 50 }
]

Should become:

[
  {
    id: 1,
    name: "Marc",
    totalOrders: 2,
    totalSpent: 150
  },
  {
    id: 2,
    name: "Anna",
    totalOrders: 0,
    totalSpent: 0
  }
]
*/

function getUsersWithOrderTotal(users, orders) {
  return users.map((user) => {
    const userOrders = orders.filter((order) => {
      return order.userId === user.id;
    });
    const totalOrders = userOrders.length;

    const totalSpent = userOrders.reduce((acc, userOrder) => {
      return acc + userOrder.total;
    }, 0);

    return {
      id: user.id,
      name: user.name,
      totalOrders,
      totalSpent,
    };
  });
}

console.log(
  getUsersWithOrderTotal(
    [
      { id: 1, name: "Marc" },
      { id: 2, name: "Anna" },
      { id: 3, name: "John" },
      { id: 4, name: "Laura" },
    ],
    [
      { id: 101, userId: 1, total: 120 },
      { id: 102, userId: 2, total: 80 },
      { id: 103, userId: 1, total: 50 },
      { id: 104, userId: 3, total: 200 },
      { id: 105, userId: 2, total: 40 },
      { id: 106, userId: 1, total: 30 },
    ],
  ),
);

/*
  Expected result:
  
  [
    {
      id: 1,
      name: "Marc",
      totalOrders: 3,
      totalSpent: 200
    },
    {
      id: 2,
      name: "Anna",
      totalOrders: 2,
      totalSpent: 120
    },
    {
      id: 3,
      name: "John",
      totalOrders: 1,
      totalSpent: 200
    },
    {
      id: 4,
      name: "Laura",
      totalOrders: 0,
      totalSpent: 0
    }
  ]
  */

/*   Explanation:
The function uses map() to transform each user into a new object containing their order statistics.

For each user, filter() finds all orders whose userId matches the user's id.

The length of the filtered array gives the total number of orders.

Then, reduce() adds the total value of all the user's orders to calculate the total amount spent.

Users without orders still appear because map() iterates through the users array, and their filtered orders array will be empty.

Time Complexity: O(u × o)
Where u is the number of users and o is the number of orders. For each user, the function searches through all orders.

Space Complexity: O(u + o)
The function creates a new result array with one object per user, and filter() may temporarily create an array containing orders for the current user. */
