function getYoungestUser(users) {
  return users.reduce((acc, user) => {
    if (acc.age < user.age) {
      return acc;
    }
    return user;
  });
}

console.log(
  getYoungestUser([
    { name: "Marc", age: 34 },
    { name: "Ana", age: 17 },
    { name: "John", age: 41 },
  ]),
);

/* I use `reduce()` because I want to reduce the array of users to a single result: the youngest user.

The accumulator represents the youngest user found so far.

For each user, I compare their age with the accumulator's age.

If the accumulator is younger, I keep it by returning `acc`.

Otherwise, I return the current user, which becomes the new accumulator.

Because I do not provide an initial value, `reduce()` uses the first user as the initial accumulator.

The time complexity is O(n) because every user is processed once.

The space complexity is O(1) because I only keep a reference to the youngest user found so far. */
