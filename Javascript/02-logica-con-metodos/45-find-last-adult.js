function findLastAdult(users) {
  return users.findLast((user) => user.age >= 18);
}

console.log(
  findLastAdult([
    { name: "Ana", age: 17 },
    { name: "Marc", age: 34 },
    { name: "John", age: 16 },
    { name: "Lucy", age: 22 },
  ]),
);

/* I use the `findLast()` method because I want to return the last element that satisfies a condition.

For each user, I check whether their age is 18 or older.

`findLast()` searches from the end of the array toward the beginning and returns the first matching element it finds in that direction.

If no user satisfies the condition, it returns `undefined`.

The time complexity is O(n) in the worst case because it may need to check every user.

The space complexity is O(1) because it does not create a new data structure. */
