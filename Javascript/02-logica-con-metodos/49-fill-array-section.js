function fillSection(values) {
  return values.fill("X", 1, 3);
}

console.log(fillSection(["a", "b", "c", "d", "e"]));
// ["a", "X", "X", "d", "e"]

/* I use the `fill()` method because I want to replace a range of elements in the original array with the same value.

I pass `"X"` as the value, `1` as the starting index, and `3` as the ending index.

The starting index is included, but the ending index is excluded.

So indexes 1 and 2 are replaced with `"X"`.

`fill()` modifies the original array and also returns that same array.

The time complexity is O(k), where `k` is the number of elements being replaced.

The space complexity is O(1) because no new array is created. */
