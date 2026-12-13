function twoSum(list, expected) {
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (list[i] + list[j] === expected) {
        return [i, j];
      }
    }
  }
}

console.log(twoSum([2, 7, 11, 15], 26));

/* First, I create two nested `for` loops to compare different pairs of numbers in the array.

The first loop iterates through each element, and the second loop starts from the next index to avoid comparing an element with itself or checking the same pair twice.

On each iteration, I check whether the sum of the two current values is equal to the expected target.

If it is, I return an array containing their indexes.

The time complexity is O(n²) because, for each element, we may iterate through the remaining elements of the array.

The space complexity is O(1) because we only use a fixed number of variables. */
