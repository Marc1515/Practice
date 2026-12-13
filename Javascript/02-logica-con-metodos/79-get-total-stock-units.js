function getTotalStockUnits(products) {
  return products.reduce((total, product) => total + product.quantity, 0);
}

console.log(
  getTotalStockUnits([
    { name: "Mouse", quantity: 2 },
    { name: "Keyboard", quantity: 0 },
    { name: "Monitor", quantity: 3 },
    { name: "Webcam", quantity: 5 },
  ]),
);

/* I use `reduce()` because I want to combine all product quantities into a single total value.

The accumulator starts at `0`.

For each product, I add `product.quantity` to the accumulator.

After processing all products, `reduce()` returns the total number of units in stock.

The time complexity is O(n) because every product is processed once.

The space complexity is O(1) because only the accumulator is used. */
