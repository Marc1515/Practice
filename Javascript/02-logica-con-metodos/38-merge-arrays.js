function mergeArrays(first, second) {
  const newArray = first.concat(second);

  return newArray;
}

console.log(mergeArrays([1, 2], [3, 4]));

/* I use the `concat()` method because I want to combine two arrays into a new array.

`concat()` adds the elements of the second array after the elements of the first one.

It does not modify either original array.

The time complexity is O(n + m) because JavaScript needs to copy the elements from both arrays.

The space complexity is O(n + m) because a new array is created containing all the elements. */
