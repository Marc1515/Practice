function getMostExpensiveInStockProduct(products) {
  return products
    .filter((product) => product.quantity > 0)
    .reduce((mostExpensive, product) => {
      if (mostExpensive.price > product.price) {
        return mostExpensive;
      }
      return product;
    });
}

console.log(
  getMostExpensiveInStockProduct([
    { name: "Mouse", price: 25, quantity: 2 },
    { name: "Keyboard", price: 50, quantity: 0 },
    { name: "Monitor", price: 200, quantity: 3 },
    { name: "Webcam", price: 40, quantity: 5 },
  ]),
);

/* I first use `filter()` to keep only the products whose quantity is greater than 0.

Then I use `reduce()` to find the most expensive product among those in-stock products.

The accumulator represents the most expensive product found so far.

For each product, I compare its price with the accumulator's price.

If the accumulator is more expensive, I keep it. Otherwise, I return the current product so it becomes the new accumulator.

The time complexity is O(n) because `filter()` and `reduce()` each process the products once, and O(n + n) simplifies to O(n).

The space complexity is O(n) because `filter()` creates a new array containing the in-stock products. */
