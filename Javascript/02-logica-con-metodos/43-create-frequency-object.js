function createFrequencyObject(value) {
  return value.reduce((acc, x) => {
    if (acc[x] === undefined) {
      acc[x] = 1;
    } else {
      acc[x]++;
    }

    return acc;
  }, {});
}

console.log(createFrequencyObject(["a", "b", "a", "c", "b", "a"]));

/* I use the `reduce()` method because I want to transform the entire array into a single object containing the frequency of each value.

The accumulator starts as an empty object `{}`.

For each value, I check whether that key already exists in the accumulator.

If it does not exist, I create it with a value of `1`.

If it already exists, I increase its count by one.

At the end, `reduce()` returns the frequency object.

The time complexity is O(n) on average because every element is processed once and object property access is typically O(1).

The space complexity is O(k), where `k` is the number of distinct values stored in the object. */
