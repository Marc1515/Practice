function countDistinctValues(valuesList) {
  let valuesObject = {};
  let count = 0;
  for (let i = 0; i < valuesList.length; i++) {
    if (valuesObject[valuesList[i]] === undefined) {
      valuesObject[valuesList[i]] = true;
      count++;
    }
  }
  return count;
}

console.log(countDistinctValues([1, 2, 2, 3, 3, 3]));

/* First, I create two variables: an empty object to keep track of the values I have already seen, and a counter to keep track of how many distinct values I have found.

Then I create a `for` loop to iterate through the array once.

On each iteration, I check whether the current value is not already in the object.

If it is `undefined`, it means I have not seen that value before, so I add it as a key to the object and assign `true` as its value. Then I increase the counter by 1.

Finally, I return `count`.

The time complexity is O(n) because we iterate through the input array once.

The space complexity is O(n) because, in the worst case, every value in the input array is different, so the object may contain one key for every element in the array. */
