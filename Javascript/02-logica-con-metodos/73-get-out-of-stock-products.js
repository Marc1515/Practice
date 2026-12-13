function getOutOfStockProducts(users) {
  return users.filter((user) => user.quantity === 0);
}

console.log(
  getOutOfStockProducts([
    { name: "Mouse", price: 25, quantity: 2 },
    { name: "Keyboard", price: 50, quantity: 0 },
    { name: "Monitor", price: 200, quantity: 0 },
  ]),
);

/* I use `filter()` because I want to keep only the products that satisfy a specific condition.

For each product, I check whether `quantity` is equal to `0`.

If the condition is true, that product is included in the new array.

The time complexity is O(n) because every product is checked once.

The space complexity is O(n) in the worst case because `filter()` can return a new array containing all products. */
