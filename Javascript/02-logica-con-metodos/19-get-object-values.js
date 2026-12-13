function getObjectValues(object) {
  return Object.values(object);
}

console.log(
  getObjectValues({
    name: "Marc",
    age: 34,
    city: "Dublin",
  }),
);

/* I use `Object.values()` because it returns an array containing all the values of an object's enumerable properties.

For example, an object with the values `"Marc"`, `34`, and `"Dublin"` returns the array `["Marc", 34, "Dublin"]`.

The original object is not modified.

The time complexity is O(n) because JavaScript needs to collect all the object's values.

The space complexity is O(n) because `Object.values()` creates a new array containing those values. */
