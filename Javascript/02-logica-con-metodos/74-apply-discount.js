function applyDiscount(products, discount) {
  return products.map((product) => {
    return {
      ...product,
      price: product.price - (product.price * discount) / 100,
    };
  });
}
console.log(
  applyDiscount(
    [
      { name: "Mouse", price: 25 },
      { name: "Keyboard", price: 50 },
      { name: "Monitor", price: 200 },
    ],
    20,
  ),
);

/* I use `map()` because I want to transform each product into a new product object.

For each product, I use the spread operator to copy all of its properties.

Then I overwrite the `price` property with the discounted price.

I calculate the new price without assigning anything to the original product, so the original objects are not modified.

The time complexity is O(n) because every product is processed once.

The space complexity is O(n) because a new array containing new product objects is created. */
