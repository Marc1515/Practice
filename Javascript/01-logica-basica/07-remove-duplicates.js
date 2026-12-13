function removeDuplicates(numbers) {
  let seen = [];

  for (let i = 0; i < numbers.length; i++) {
    let alreadySeen = false;

    for (let j = 0; j < seen.length; j++) {
      if (numbers[i] === seen[j]) {
        alreadySeen = true;
      }
    }
    if (!alreadySeen) {
      seen.push(numbers[i]);
    }
  }
  return seen;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));

/* First, I create an empty array called `seen` to store the unique values.

Then I create a `for` loop to iterate through the input array. On each iteration, I initialize a boolean variable called `alreadySeen` as `false`.

Inside the first loop, I create a nested loop that compares the current value from `numbers` with every value already stored in `seen`.

If a matching value is found, I change `alreadySeen` to `true`.

After the nested loop finishes, if `alreadySeen` is still `false`, I add the current number to the `seen` array.

Finally, I return the `seen` array.

The time complexity is O(n²) in the worst case because, for each element in the input array, we may iterate through all the elements already stored in `seen`.

The space complexity is O(n) because we create a new array that may contain all the values from the input array. */
