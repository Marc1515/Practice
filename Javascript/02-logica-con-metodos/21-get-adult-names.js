function getAdultNames(adults) {
  return adults.filter(({ age }) => age >= 18).map(({ name }) => name);
}

console.log(
  getAdultNames([
    { name: "Ana", age: 17 },
    { name: "Marc", age: 34 },
    { name: "John", age: 21 },
  ]),
);

/* I first use `filter()` to keep only the users whose age is 18 or older.

Then I use `map()` to transform each remaining user object into just its `name`.

The result is a new array containing only the names of the adult users.

The original array is not modified.

The time complexity is O(n) because `filter()` processes the array once and `map()` processes the filtered result once. O(n + n) simplifies to O(n).

The space complexity is O(n) because both methods create new arrays. */
