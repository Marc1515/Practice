function longestStreak(numbers) {
  let count = 1;
  let largest = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === numbers[i + 1]) {
      count++;
    } else {
      count = 1;
    }
    if (count > largest) {
      largest = count;
    }
  }
  return largest;
}

console.log(longestStreak([1, 2, 3, 4]));

/* First, I create two variables: one to count the current consecutive streak, initialized to 1, and another one to store the longest streak found so far.

Then I create a `for` loop to iterate through the array once.

On each iteration, I check whether the current value is equal to the next value.

If they are equal, I increase the current streak counter by 1. Otherwise, I reset the counter to 1 because a new streak starts.

Then I check whether the current streak is greater than the longest streak found so far. If it is, I update `largest` with the current counter value.

Finally, I return `largest`.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(1) because we only use a fixed number of additional variables, regardless of the size of the input array. */
