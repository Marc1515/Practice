function getActiveAdultNames(users) {
  return users
    .filter((x) => x.active === true && x.age >= 18)
    .map((x) => x.name)
    .sort();
}

console.log(
  getActiveAdultNames([
    { name: "Marc", age: 34, active: true },
    { name: "Ana", age: 17, active: true },
    { name: "John", age: 21, active: false },
    { name: "Lucy", age: 25, active: true },
  ]),
);

/* I first use `filter()` to keep only users who are active and 18 or older.

Then I use `map()` to transform those user objects into their names.

Finally, I sort the resulting names alphabetically.

The original `users` array is not modified because `filter()` and `map()` create new arrays before sorting.

The time complexity is O(n log n) overall because filtering and mapping are O(n), while sorting is generally O(n log n).

The space complexity is O(n) because new arrays are created during the process. */
