function getLastIndex(list, target) {
  return list.lastIndexOf(target);
}

console.log(getLastIndex([1, 2, 3, 2, 4], 2));

/* I use the `lastIndexOf()` method because I want to find the position of the last occurrence of a specific value in an array.

It searches from the end of the array toward the beginning.

If the value is found, it returns its index.

If the value does not exist, it returns `-1`.

The time complexity is O(n) in the worst case because it may need to inspect every element.

The space complexity is O(1) because no new data structure is created. */
