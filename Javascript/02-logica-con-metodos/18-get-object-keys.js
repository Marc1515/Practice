function getObjectKeys(object) {
  return Object.keys(object);
}

console.log(
  getObjectKeys({
    name: "Marc",
    age: 34,
    city: "Dublin",
  }),
);

/* I use `Object.keys()` because it returns an array containing all the enumerable property names of an object.

For example, an object with the properties `name`, `age`, and `city` returns the array `["name", "age", "city"]`.

The original object is not modified.

The time complexity is O(n) because JavaScript needs to collect all the object's keys.

The space complexity is O(n) because `Object.keys()` creates a new array containing those keys. */
