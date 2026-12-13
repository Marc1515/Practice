function countGreaterThan(numbers, target) {
  let count = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > target) {
      count++;
    }
  }
  return count;
}

console.log(countGreaterThan([1, 5, 8, 3, 10], 4));

/* First, I create a variable initialized to 0 to keep track of how many numbers are greater than the target.

Then I create a `for` loop to iterate through the array once.

On each iteration, I check whether the current value is greater than the target.

If it is, I increase the `count` variable by 1.

Finally, I return the count.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(1) because we only use one additional numeric variable, and the amount of extra memory does not grow with the size of the input array. */
