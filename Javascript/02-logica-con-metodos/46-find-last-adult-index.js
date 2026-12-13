function findLastAdultIndex(users) {
  return users.findLastIndex((user) => user.age >= 18);
}

console.log(
  findLastAdultIndex([
    { name: "Ana", age: 17 },
    { name: "Marc", age: 34 },
    { name: "John", age: 16 },
    { name: "Lucy", age: 22 },
  ]),
);

/* I use the `findLastIndex()` method because I want to return the index of the last element that satisfies a condition.

For each user, I check whether their age is 18 or older.

`findLastIndex()` searches from the end of the array toward the beginning.

When it finds a match, it returns that user's index.

If no user satisfies the condition, it returns `-1`.

The time complexity is O(n) in the worst case because it may need to check every user.

The space complexity is O(1) because it does not create a new data structure.
 */
