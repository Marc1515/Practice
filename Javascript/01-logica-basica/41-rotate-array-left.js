function rotateLeft(values) {
  let result = [];

  for (let i = 1; i < values.length; i++) {
    result.push(values[i]);
  }

  result.push(values[0]);

  return result;
}
console.log(rotateLeft([1, 2, 3, 4]));

/* First, I create an empty array to store the result.

Then I create a `for` loop to iterate through the input array, starting from index 1.

On each iteration, I add the current value to the result array.

After the loop finishes, I add the first element of the original array to the end of the result array.

Finally, I return the result.

The time complexity is O(n) because we iterate through the input array once.

The space complexity is O(n) because we create a new array whose size grows with the size of the input array. */
