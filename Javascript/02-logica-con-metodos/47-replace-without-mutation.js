function replaceWithoutMutation(list) {
  return list.toSpliced(1, 2, "X", "Y");
}

console.log(replaceWithoutMutation(["a", "b", "c", "d"]));

/* I use the `toSpliced()` method because I want to replace elements without modifying the original array.

I start at index 1, remove two elements, and insert `"X"` and `"Y"`.

Unlike `splice()`, `toSpliced()` returns a new array and leaves the original array unchanged.

The time complexity is O(n) because JavaScript needs to create a new array and copy the elements.

The space complexity is O(n) because a new array is created. */
