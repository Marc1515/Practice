function countConsecutiveDuplicates(values) {
  let counter = 0;

  for (let i = 1; i < values.length; i++) {
    if (values[i] === values[i - 1]) {
      counter++;
    }
  }
  return counter;
}

console.log(countConsecutiveDuplicates([1, 1, 2, 2, 2, 3]));

/* First, I create a counter to keep track of how many times a value is repeated consecutively.

Then I create a `for` loop starting from index 1 to iterate through the array.

On each iteration, I compare the current value with the previous one.

If they are equal, I increase the counter by 1.

Finally, I return the counter.

The time complexity is O(n) because we iterate through the input array once.

The space complexity is O(1) because we only use a fixed number of additional variables, regardless of the size of the input array. */
