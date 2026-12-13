function countPeaks(numbers) {
  let counter = 0;
  for (let i = 1; i < numbers.length - 1; i++) {
    if (numbers[i] > numbers[i - 1] && numbers[i] > numbers[i + 1]) {
      counter++;
    }
  }
  return counter;
}

console.log(countPeaks([1, 3, 2, 4, 1]));

/* First, I create a counter variable to keep track of how many peaks I find.

Then I create a `for` loop starting from index 1 because the first element cannot be a peak.

I stop before the last element because it does not have a value on its right side.

On each iteration, I check whether the current number is greater than both the previous number and the next number.

If both conditions are true, I increase the counter by 1.

Finally, I return the counter.

The time complexity is O(n) because we iterate through the input array once.

The space complexity is O(1) because we only use a fixed number of additional variables, regardless of the size of the input array. */
