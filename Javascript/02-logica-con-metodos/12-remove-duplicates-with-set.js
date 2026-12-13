function removeDuplicates(values) {
  const setValues = new Set(values);

  return Array.from(setValues);
}

console.log(removeDuplicates([1, 2, 2, 3, 3, 3]));

/* I use a `Set` because it stores only unique values and automatically removes duplicates.

First, I create a new `Set` using the input array.

Then I convert the `Set` back into an array using `Array.from()`.

Finally, I return the new array containing only unique values.

The time complexity is O(n) on average because creating the `Set` requires processing all elements once.

The space complexity is O(n) because the `Set` and the returned array may both grow with the size of the input. */
