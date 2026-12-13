function createObjectFromEntries(list) {
  return Object.fromEntries(list);
}

console.log(
  createObjectFromEntries([
    ["name", "Marc"],
    ["age", 34],
    ["city", "Dublin"],
  ]),
);

/* I use `Object.fromEntries()` because it converts an array of key-value pairs into an object.

Each inner array must contain two elements: the first one becomes the key and the second one becomes the value.

For example, `["name", "Marc"]` becomes the property `name: "Marc"`.

The time complexity is O(n) because JavaScript needs to process all the key-value pairs.

The space complexity is O(n) because a new object is created containing all the entries. */
