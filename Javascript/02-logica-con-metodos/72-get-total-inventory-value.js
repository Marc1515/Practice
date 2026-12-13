function getTotalInventoryValue(users) {
  return users.reduce((acc, user) => {
    return acc + user.price * user.quantity;
  }, 0);
}

console.log(
  getTotalInventoryValue([
    { name: "Mouse", price: 25, quantity: 2 },
    { name: "Keyboard", price: 50, quantity: 3 },
    { name: "Monitor", price: 200, quantity: 1 },
  ]),
);

/* I use `reduce()` because I want to combine all product stock values into a single total.

For each product, I multiply `price` by `quantity` to calculate the value of that product's stock.

Then I add that value to the accumulator.

The accumulator starts at `0`, and after all products are processed, `reduce()` returns the total inventory value.

The time complexity is O(n) because every product is processed once.

The space complexity is O(1) because only the accumulator is used. */
