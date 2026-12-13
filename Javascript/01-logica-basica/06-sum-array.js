function sumArraynumbers(numbers) {
  let total = 0;

  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total;
}

console.log(sumArraynumbers([1, 2, 3, 4]));

/* First, I initialize a new variable called `total` with 0.

Then I create a `for` loop starting from the first index of the array.

On each iteration, I add the current value of the array to `total`.

Finally, I return the total.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(1) because we only use one additional numeric variable to store the total. */
