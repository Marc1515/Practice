function findMinimum(numbers) {
  let minimun = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (minimun > numbers[i]) {
      minimun = numbers[i];
    }
  }

  return minimun;
}

console.log(findMinimum([4, 2, 7, 1, 9]));

/* First, I create a variable to store the first value of the array.

Then I start the loop from the second element because the first one is already stored in `minimum`.

On each iteration, I check whether the current number is smaller than the value stored in `minimum`.

If it is, I update `minimum` with the current number.

Finally, I return `minimum`.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(1) because we only use one additional variable, regardless of the size of the input array. */
