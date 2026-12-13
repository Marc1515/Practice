function findDifference(first, second) {
  let seen;
  let newArray = [];

  for (let i = 0; i < first.length; i++) {
    seen = false;
    for (let j = 0; j < second.length; j++) {
      if (first[i] === second[j]) {
        seen = true;
      }
    }
    if (!seen) {
      newArray.push(first[i]);
    }
  }

  return newArray;
}

console.log(findDifference(["a", "b", "c"], ["b"]));

/* First, I create two variables: a boolean variable to keep track of whether the current value has been found in the second array, and an empty array to store the values that are missing from the second array.

Then I create a `for` loop to iterate through the first array.

At the beginning of each iteration, I set `seen` to `false` and start a nested loop to iterate through the second array.

On each iteration of the nested loop, I compare the current value from the first array with the current value from the second array. If they are equal, I change `seen` to `true`.

After the nested loop finishes, I check the value of `seen`. If it is still `false`, it means the current value from the first array does not exist in the second array, so I add it to `newArray`.

Finally, I return `newArray`.

The time complexity is O(n × m) because, in the worst case, for every element in the first array we iterate through the entire second array.

The space complexity is O(n) because, in the worst case, the result array may contain every element from the first input array. */
