function getAverageInStockPrice(products) {
  const stockProducts = products.filter((product) => product.quantity > 0);

  const totalPrice = stockProducts.reduce((totalPrice, product) => {
    return totalPrice + product.price;
  }, 0);

  return totalPrice / stockProducts.length;
}

console.log(
  getAverageInStockPrice([
    { name: "Mouse", price: 25, quantity: 2 },
    { name: "Keyboard", price: 50, quantity: 0 },
    { name: "Monitor", price: 200, quantity: 3 },
    { name: "Webcam", price: 40, quantity: 5 },
  ]),
);

/* I first use `filter()` to create a new array containing only the products that are in stock.

Then I use `reduce()` to calculate the total price of those products.

Finally, I divide the total price by the number of in-stock products using `stockProducts.length`.

The time complexity is O(n) because `filter()` and `reduce()` each process the products once, and O(n + n) simplifies to O(n).

The space complexity is O(n) because `filter()` creates a new array containing the in-stock products. */
