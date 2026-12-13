/*
Exercise 9 — Get User Order Stats

Create a function called getUserOrderStats that receives:
- an array of users
- an array of orders

Return a new array containing one object for each user with:
- id
- name
- totalOrders: total number of orders made by the user
- completedOrders: number of completed orders
- pendingOrders: number of pending orders
- totalSpent: sum of the total ONLY from completed orders

Users without orders must still appear with all statistics set to 0.

Do not modify the original arrays.

Try to avoid searching through the complete orders array separately
for every user.

Example:

users:
[
  { id: 1, name: "Marc" },
  { id: 2, name: "Anna" }
]

orders:
[
  { id: 101, userId: 1, status: "completed", total: 100 },
  { id: 102, userId: 1, status: "pending", total: 50 }
]

Should become:

[
  {
    id: 1,
    name: "Marc",
    totalOrders: 2,
    completedOrders: 1,
    pendingOrders: 1,
    totalSpent: 100
  },
  {
    id: 2,
    name: "Anna",
    totalOrders: 0,
    completedOrders: 0,
    pendingOrders: 0,
    totalSpent: 0
  }
]
*/

function getUserOrderStats(users, orders) {
  const statsByUser = orders.reduce((acc, order) => {
    if (acc[order.userId] === undefined) {
      acc[order.userId] = {
        totalOrders: 1,
        completedOrders: order.status === "completed" ? 1 : 0,
        pendingOrders: order.status === "pending" ? 1 : 0,
        totalSpent: order.status === "completed" ? order.total : 0,
      };
    } else {
      acc[order.userId] = {
        totalOrders: acc[order.userId].totalOrders + 1,
        completedOrders:
          order.status === "completed"
            ? acc[order.userId].completedOrders + 1
            : acc[order.userId].completedOrders,
        pendingOrders:
          order.status === "pending"
            ? acc[order.userId].pendingOrders + 1
            : acc[order.userId].pendingOrders,
        totalSpent:
          order.status === "completed"
            ? acc[order.userId].totalSpent + order.total
            : acc[order.userId].totalSpent,
      };
    }

    return acc;
  }, {});

  return users.map((user) => {
    return {
      id: user.id,
      name: user.name,
      totalOrders:
        statsByUser[user.id] !== undefined
          ? statsByUser[user.id].totalOrders
          : 0,
      completedOrders:
        statsByUser[user.id] !== undefined
          ? statsByUser[user.id].completedOrders
          : 0,
      pendingOrders:
        statsByUser[user.id] !== undefined
          ? statsByUser[user.id].pendingOrders
          : 0,
      totalSpent:
        statsByUser[user.id] !== undefined
          ? statsByUser[user.id].totalSpent
          : 0,
    };
  });
}

console.log(
  getUserOrderStats(
    [
      { id: 1, name: "Marc" },
      { id: 2, name: "Anna" },
      { id: 3, name: "John" },
      { id: 4, name: "Laura" },
    ],
    [
      { id: 101, userId: 1, status: "completed", total: 120 },
      { id: 102, userId: 2, status: "pending", total: 80 },
      { id: 103, userId: 1, status: "completed", total: 50 },
      { id: 104, userId: 3, status: "completed", total: 200 },
      { id: 105, userId: 2, status: "completed", total: 40 },
      { id: 106, userId: 1, status: "pending", total: 30 },
      { id: 107, userId: 3, status: "pending", total: 70 },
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
      completedOrders: 2,
      pendingOrders: 1,
      totalSpent: 170
    },
    {
      id: 2,
      name: "Anna",
      totalOrders: 2,
      completedOrders: 1,
      pendingOrders: 1,
      totalSpent: 40
    },
    {
      id: 3,
      name: "John",
      totalOrders: 2,
      completedOrders: 1,
      pendingOrders: 1,
      totalSpent: 200
    },
    {
      id: 4,
      name: "Laura",
      totalOrders: 0,
      completedOrders: 0,
      pendingOrders: 0,
      totalSpent: 0
    }
  ]
  */

/*   Explanation:
The function first uses reduce() to create an object containing order statistics indexed by user ID.

For each order, it updates the total number of orders, completed orders, pending orders, and the total amount spent on completed orders.

Then, map() creates the final array of users. Each user's statistics can be accessed directly using their ID as a key in statsByUser.

If a user does not have any orders, the ternary operators return 0 for all statistics.

This approach avoids searching through the entire orders array separately for every user.

Time Complexity: O(o + u)
Where o is the number of orders and u is the number of users. The orders array is traversed once and the users array is traversed once.

Space Complexity: O(u + k)
Where u is the number of users in the final result and k is the number of unique user IDs stored in statsByUser. In the worst case, this is O(u + o). */
