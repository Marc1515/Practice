function countOccurrences(values, target) {
  return values.reduce((acc, x) => {
    if (x === target) {
      acc++;
    }
    return acc;
  }, 0);
}

console.log(countOccurrences([1, 2, 2, 3, 2, 4], 2));

/* I use the `reduce()` method because I want to process the entire array and reduce it to a single result: the number of times the target appears.

The accumulator starts at `0`.

For each element, I compare it with the target.

If the current value matches the target, I increase the accumulator by one.

At the end, `reduce()` returns the total number of occurrences.

The time complexity is O(n) because every element is checked once.

The space complexity is O(1) because only the accumulator is used. */
