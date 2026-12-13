function sortUsersByAge(users) {
  return users.toSorted((a, b) => a.age - b.age);
}

console.log(
  sortUsersByAge([
    { name: "Marc", age: 34 },
    { name: "Ana", age: 17 },
    { name: "John", age: 21 },
  ]),
);

/* I use the `toSorted()` method because I want to return a new sorted array without modifying the original one.

The comparator receives two user objects, `a` and `b`.

I subtract `b.age` from `a.age`.

If the result is negative, `a` comes before `b`. If it is positive, `b` comes before `a`.

This sorts the users from youngest to oldest.

The time complexity is generally O(n log n) because sorting algorithms typically require that amount of work.

The space complexity is O(n) because `toSorted()` creates a new array. */
