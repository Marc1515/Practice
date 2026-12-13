function countOccurrences(numbers, value) {
  let count = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === value) {
      count++;
    }
  }

  return count;
}

console.log(countOccurrences([1, 2, 3, 2, 4, 2], 2));

/* First, I initialize a new variable with 0 to store the count.

Then I create a `for` loop starting from the first index of the array.

On each iteration, I compare the current value of the array with the value received as the second argument.

If both values are equal, I increase the `count` variable by 1.

Finally, I return the count.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(1) because we only use one additional numeric variable. */
