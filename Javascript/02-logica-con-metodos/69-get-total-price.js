function getTotalPrice(users) {
  return users.reduce((acc, user) => {
    return acc + user.price;
  }, 0);
}

console.log(
  getTotalPrice([
    { name: "Mouse", price: 25 },
    { name: "Keyboard", price: 50 },
    { name: "Monitor", price: 200 },
  ]),
);

/* I use `reduce()` because I want to combine all product prices into a single total value.

The accumulator starts at `0`.

For each product, I add `product.price` to the accumulator.

After processing all products, `reduce()` returns the total price.

The time complexity is O(n) because every product is processed once.

The space complexity is O(1) because only the accumulator is used. */
