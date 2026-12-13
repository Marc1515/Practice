function getProductNamesSorted(users) {
  return users.map((user) => user.name).sort();
}

console.log(
  getProductNamesSorted([
    { name: "Mouse", price: 25 },
    { name: "Keyboard", price: 50 },
    { name: "Monitor", price: 200 },
  ]),
);

/* I first use `map()` to transform the product objects into their names.

`map()` creates a new array, so I can safely use `sort()` on that result without modifying the original products array.

Then I use `sort()` to arrange the product names alphabetically.

The time complexity is O(n log n) overall because `map()` is O(n) and sorting is generally O(n log n).

The space complexity is O(n) because `map()` creates a new array containing the product names. */
