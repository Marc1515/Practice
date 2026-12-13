function replaceSection(values) {
  values.splice(1, 2, "X", "Y");
  return values;
}

console.log(replaceSection(["a", "b", "c", "d"]));

/* I use the `splice()` method because it allows me to modify the original array by removing and inserting elements.

I start at index 1 and remove two elements.

Then I insert `"X"` and `"Y"` in the same position.

Because `splice()` returns the removed elements, I do not return the result of `splice()` directly.

Instead, I call `splice()` first and then return the modified original array.

The time complexity is O(n) in the worst case because JavaScript may need to shift elements inside the array.

The space complexity is O(1) for this specific case because we modify the original array and only insert a fixed number of elements. */
