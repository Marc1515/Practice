function sortNumbersAscending(numbers) {
  return numbers.toSorted((a, b) => a - b);
}

console.log(sortNumbersAscending([4, 1, 7, 2]));

/* I use the `toSorted()` method because it returns a new sorted array without modifying the original one.

I pass the comparison function `(a, b) => a - b` so that JavaScript sorts the values numerically in ascending order.

If the result of `a - b` is negative, `a` is placed before `b`. If it is positive, `b` is placed before `a`.

Finally, `toSorted()` returns the sorted array.

The time complexity is generally O(n log n).

The space complexity is O(n) because `toSorted()` creates a new array instead of modifying the original one. */
