function removeValue(values, target) {
  let newList = [];
  for (let i = 0; i < values.length; i++) {
    if (values[i] !== target) {
      newList.push(values[i]);
    }
  }
  return newList;
}
console.log(removeValue([1, 2, 3], 5));

/* First, I create a new empty array to store the values that should remain.

Then I iterate through the input array using a `for` loop.

On each iteration, I check whether the current value is different from the target received as the second parameter.

If it is different, I push the current value into the new array.

Finally, I return the new array.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(n) because, in the worst case, the new array may contain all the elements from the input array. */
