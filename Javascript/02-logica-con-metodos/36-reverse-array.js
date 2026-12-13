function reverseArray(list) {
  return list.toReversed();
}

console.log(reverseArray([1, 2, 3, 4]));

/* I use the `toReversed()` method because it returns a new array with the elements in reverse order.

Unlike `reverse()`, `toReversed()` does not modify the original array.

The time complexity is O(n) because JavaScript needs to process all the elements.

The space complexity is O(n) because a new array is created. */
