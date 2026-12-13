function getDiscountedProductNames(products, maximumPrice) {
  return products
    .filter((product) => product.price <= maximumPrice)
    .map((product) => product.name)
    .sort();
}

console.log(
  getDiscountedProductNames(
    [
      { name: "Mouse", price: 25 },
      { name: "Keyboard", price: 50 },
      { name: "Monitor", price: 200 },
      { name: "Webcam", price: 40 },
    ],
    50,
  ),
);

/* I first use `filter()` to keep only the products whose price is lower than or equal to the maximum price.

Then I use `map()` to transform those product objects into their names.

Finally, I use `sort()` to arrange the names alphabetically.

The original products array is not modified because `filter()` and `map()` create new arrays before sorting.

The time complexity is O(n log n) overall because filtering and mapping are O(n), while sorting is generally O(n log n).

The space complexity is O(n) because new arrays are created during the process. */
