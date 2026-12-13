function getFirstElements(values, target) {
  return values.slice(0, target);
}

console.log(getFirstElements([1, 2, 3, 4, 5], 3));

/* I use the `slice()` method because it returns a new array containing a selected portion of the original array without modifying it.

I pass `0` as the starting index and `target` as the ending index.

The starting index is included, but the ending index is excluded, so `slice(0, target)` returns the first `target` elements.

Finally, I return the new array.

The time complexity is O(k), where k is the number of elements copied into the new array.

The space complexity is O(k) because `slice()` creates a new array containing those elements. */
