function getAverageAge(users) {
  return (
    users.reduce((acc, user) => {
      return acc + user.age;
    }, 0) / users.length
  );
}

console.log(
  getAverageAge([
    { name: "Marc", age: 34 },
    { name: "Ana", age: 17 },
    { name: "John", age: 21 },
  ]),
);

/* I use `reduce()` to calculate the total sum of all user ages.

The accumulator starts at `0`, and for each user I add their `age`.

After getting the total, I divide it by `users.length` to calculate the average.

The time complexity is O(n) because every user is processed once.

The space complexity is O(1) because only the accumulator and the final result are used. */
