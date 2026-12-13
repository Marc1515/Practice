function findLargest(numbers) {
  let largest = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (largest < numbers[i]) {
      largest = numbers[i];
    }
  }

  return largest;
}

console.log(findLargest([3, 8, 2, 10, 5]));

/* First, I create a new variable to store the first value of the array.

Then I create a `for` loop starting from index 1 because the value at index 0 is already stored in `largest`.

On each iteration, I compare the value stored in `largest` with the current value of the array. If the current value is greater than `largest`, I replace the old value with the current one.

Finally, I return `largest`.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(1) because we only use one additional variable, regardless of the size of the input array. */
