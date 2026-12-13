function findFirstDuplicate(numbers) {
  let objectNumbers = {};
  for (let i = 0; i < numbers.length; i++) {
    if (objectNumbers[numbers[i]] === undefined) {
      objectNumbers[numbers[i]] = true;
    } else {
      return numbers[i];
    }
  }
  return null;
}

console.log(findFirstDuplicate([2, 1, 3, 5, 3, 2]));

/* First, I create an empty object to keep track of the values I have already seen.

Then I create a `for` loop to iterate through the array once.

On each iteration, I check whether the current value already exists in the object.

If its value is `undefined`, it means I have not seen that number before, so I add it as a key to the object and assign `true` as its value.

Otherwise, it means I have already seen that value, so I immediately return the current number.

If the loop finishes without returning any value, it means there are no duplicates, so I return `null`.

The time complexity is O(n) because we iterate through the input array once.

The space complexity is O(n) because, in the worst case, the object may contain one key for every value in the input array. */
