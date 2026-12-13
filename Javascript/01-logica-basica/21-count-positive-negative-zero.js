function countNumbers(numbers) {
  let result = { positive: 0, negative: 0, zero: 0 };

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 0) {
      result["positive"]++;
    } else if (numbers[i] < 0) {
      result["negative"]++;
    } else {
      result["zero"]++;
    }
  }
  return result;
}

console.log(countNumbers([3, -1, 0, 7, -5, 0]));

/* First, I create an object with the required keys and initialize all their values to 0.

Then I create a `for` loop to iterate through the array once.

On each iteration, I check whether the current value is greater than 0. If it is, I increase the `positive` counter.

If the value is less than 0, I increase the `negative` counter.

Otherwise, the value must be 0, so I increase the `zero` counter.

Finally, I return the result object.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(1) because the result object always contains the same three key-value pairs, regardless of the size of the input array. */
