function getExpensiveProductNames(users, minimumPrice) {
  return users
    .filter((user) => user.price >= minimumPrice)
    .map((user) => user.name);
}

console.log(
  getExpensiveProductNames(
    [
      { name: "Mouse", price: 25 },
      { name: "Keyboard", price: 50 },
      { name: "Monitor", price: 200 },
    ],
    50,
  ),
);

/* I first use `filter()` to keep only the products whose price is greater than or equal to the minimum price.

Then I use `map()` to transform those product objects into their names.

The result is a new array containing only the names of the products that meet the price condition.

The time complexity is O(n) because `filter()` and `map()` each process the array once, and O(n + n) simplifies to O(n).

The space complexity is O(n) because new arrays are created during the process. */
