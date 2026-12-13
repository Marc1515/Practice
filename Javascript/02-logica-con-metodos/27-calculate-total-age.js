function calculateTotalAge(users) {
  return users.reduce((acc, x) => acc + x.age, 0);
}

console.log(
  calculateTotalAge([
    { name: "Ana", age: 17 },
    { name: "Marc", age: 34 },
    { name: "John", age: 21 },
  ]),
);

/* I use the `reduce()` method because I want to combine all the users' ages into a single value.

The accumulator starts at `0`.

For each user, I add their `age` to the accumulator.

After processing all users, `reduce()` returns the total sum of all ages.

The time complexity is O(n) because every user is processed once.

The space complexity is O(1) because only the accumulator is used. */
