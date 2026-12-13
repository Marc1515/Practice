function findIndex(values, target) {
  for (let i = 0; i < values.length; i++) {
    if (values[i] === target) {
      return i;
    }
  }
  return -1;
}

console.log(findIndex(["a", "b", "c", "d"], "c"));

/* First, I create a `for` loop to iterate through the array.

On each iteration, I check whether the current value is equal to the target received as the second parameter.

If the current value matches the target, I return the current index `i`.

If the loop finishes without finding the target, I return `-1`.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(1) because we only use the index variable `i`, and the amount of additional memory does not grow with the size of the input array.
 */
