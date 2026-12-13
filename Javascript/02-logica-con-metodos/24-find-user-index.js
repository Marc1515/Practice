function findUserIndex(users, target) {
  return users.findIndex(({ name }) => name === target);
}

console.log(
  findUserIndex(
    [
      { name: "Ana", age: 17 },
      { name: "Marc", age: 34 },
      { name: "John", age: 21 },
    ],
    "Marc",
  ),
);

/* I use the `findIndex()` method because I want to return the position of the first user that matches the target name.

For each user, I compare their `name` with the target.

When `findIndex()` finds the first match, it returns that user's index.

If no user matches, it returns `-1`.

The time complexity is O(n) in the worst case because it may need to check every user.

The space complexity is O(1) because it does not create a new array. */
