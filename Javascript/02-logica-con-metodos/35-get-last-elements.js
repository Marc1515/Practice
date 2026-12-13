function getLastElements(values, target) {
  return values.slice(-target);
}

console.log(getLastElements(["a", "b", "c", "d"], 3));

/* I use the `slice()` method because it returns a new array containing a selected portion of the original array.

By passing a negative starting index, JavaScript counts from the end of the array.

For example, `slice(-3)` returns the last three elements.

The original array is not modified.

The time complexity is O(k), where k is the number of elements copied into the new array.

The space complexity is O(k) because `slice()` creates a new array containing those elements. */
