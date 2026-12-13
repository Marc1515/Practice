function getObjectEntries(object) {
  return Object.entries(object);
}

console.log(
  getObjectEntries({
    name: "Marc",
    age: 34,
    city: "Dublin",
  }),
);

/* I use `Object.entries()` because it returns an array containing the object's key-value pairs.

Each property becomes a two-element array where the first element is the key and the second element is the value.

For example, `{ name: "Marc" }` becomes `[["name", "Marc"]]`.

The original object is not modified.

The time complexity is O(n) because JavaScript needs to process all the object's properties.

The space complexity is O(n) because `Object.entries()` creates a new array containing all the key-value pairs. */
