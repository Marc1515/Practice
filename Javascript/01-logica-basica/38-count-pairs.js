function countPairs(numbers, target) {
  let count = 0;

  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] + numbers[j] === target) {
        count++;
      }
    }
  }

  return count;
}

console.log(countPairs([2, 4, 3, 5, 7, 8, 9], 7));

/* First, I create a counter to keep track of how many pairs satisfy the condition.

Then I create a `for` loop to iterate through the array.

Because I need to compare each value with the other values in the same array, I create a nested loop.

The second loop starts at `i + 1`. This prevents comparing an element with itself and also prevents counting the same pair twice.

On each iteration, I check whether the sum of the two current values is equal to the target.

If it is, I increase the counter by 1.

Finally, I return `count`.

The time complexity is O(n²) because, in the worst case, we use nested loops over the same input array.

The space complexity is O(1) because we only use a fixed number of additional variables, regardless of the size of the input array. */
