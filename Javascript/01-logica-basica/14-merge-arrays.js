function mergeArrays(first, second) {
  let newArray = [];
  for (let i = 0; i < first.length; i++) {
    newArray.push(first[i]);
  }
  for (let i = 0; i < second.length; i++) {
    newArray.push(second[i]);
  }
  return newArray;
}

console.log(mergeArrays(["a", "b"], ["c", "d"]));

/* First, I create a new empty array.

Then I iterate through the first array received as a parameter and push each value into the new array.

After that, I iterate through the second array and do exactly the same.

Finally, I return the new array.

The time complexity is O(n + m) because we iterate through both arrays once, where n is the length of the first array and m is the length of the second array.

The space complexity is O(n + m) because we create a new array containing all the elements from both input arrays. */
