function findUserByName(users, target) {
  return users.find(({ name }) => name === target);
}

console.log(
  findUserByName(
    [
      { name: "Ana", age: 17 },
      { name: "Marc", age: 34 },
      { name: "John", age: 21 },
    ],
    "Marc",
  ),
);

/* I use the `find()` method because I want to return the first user object that matches the target name.

`find()` checks each element until the condition returns true.

When it finds a match, it immediately returns that element.

If no user matches the target name, it returns `undefined`.

The time complexity is O(n) in the worst case because it may need to check every user.

The space complexity is O(1) because it does not create a new array. */
