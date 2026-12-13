function replaceElement(list, target, replacement) {
  return list.with(target, replacement);
}
console.log(replaceElement(["a", "b", "c"], 1, "X"));

/* I use the `with()` method because I want to replace one element at a specific index without modifying the original array.

I pass the target index as the first argument and the replacement value as the second argument.

`with()` returns a new array with that element replaced.

The original array remains unchanged.

The time complexity is O(n) because JavaScript needs to create and copy a new array.

The space complexity is O(n) because a new array is created. */
