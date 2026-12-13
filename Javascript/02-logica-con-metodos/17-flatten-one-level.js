function flattenOneLevel(values) {
  return values.flat();
}

console.log(flattenOneLevel([1, [2, 3], 4, [5, 6]]));

/* I use the `flat()` method because it creates a new array with nested arrays flattened.

By default, `flat()` uses a depth of 1, so it removes only one level of nesting.

For example, `[1, [2, 3], 4]` becomes `[1, 2, 3, 4]`.

The original array is not modified.

The time complexity is O(n) because the elements need to be processed to create the flattened array.

The space complexity is O(n) because `flat()` creates a new array containing the flattened elements. */
