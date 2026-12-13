function getProductsByCategory(products, category) {
  return products.filter((product) => product.category === category);
}

console.log(
  getProductsByCategory(
    [
      { name: "Mouse", category: "Accessories" },
      { name: "Keyboard", category: "Accessories" },
      { name: "Monitor", category: "Displays" },
      { name: "Webcam", category: "Cameras" },
    ],
    "Accessories",
  ),
);

/* I use `filter()` because I want to keep only the products that satisfy a specific condition.

For each product, I compare `product.category` with the target category.

If they are equal, that product is included in the new array.

The time complexity is O(n) because every product is checked once.

The space complexity is O(n) in the worst case because `filter()` may return a new array containing all products. */
