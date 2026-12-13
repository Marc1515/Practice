function sumAllNumbers(numbers) {
  return numbers.reduce((acc, x) => acc + x, 0);
}

console.log(sumAllNumbers([1, 2, 3, 4]));

/* I used the `reduce()` method because it allows us to process all the elements in an array and accumulate them into a single result.

In this case, `acc` represents the accumulated sum and `x` represents the current value.

On each iteration, I add the current value to the accumulator.

I initialize the accumulator with `0`, which also ensures that an empty array returns `0`.

Finally, `reduce()` returns the total sum.

The time complexity is O(n) because `reduce()` processes every element in the array once.

The space complexity is O(1) because we only use a fixed accumulator value and no additional data structure grows with the size of the input. */
