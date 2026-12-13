function longestDecreasingStreak(numbers) {
  let counter = 1;
  let longest = 1;
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < numbers[i - 1]) {
      counter++;
    } else {
      counter = 1;
    }

    if (counter > longest) {
      longest = counter;
    }
  }

  return longest;
}

console.log(longestDecreasingStreak([5, 4, 3, 7, 6]));

/* First, I create two variables: one to keep track of the length of the current decreasing streak and another one to store the longest streak found so far. Both are initialized to 1.

Then I create a `for` loop starting from index 1 to iterate through the array.

On each iteration, I check whether the current number is smaller than the previous one.

If it is, I increase the current streak counter by 1. Otherwise, I reset the counter to 1 because the decreasing streak has been broken.

Also, on each iteration, I check whether the current streak is greater than the longest streak found so far. If it is, I update `longest` with the current counter value.

Finally, I return `longest`.

The time complexity is O(n) because we iterate through the input array once.

The space complexity is O(1) because we only use a fixed number of additional variables, regardless of the size of the input array. */
