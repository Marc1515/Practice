function convertNamesToUppercase(words) {
  return words.map((x) => x.toUpperCase());
}

console.log(convertNamesToUppercase(["marc", "anna", "john"]));

/* I used the `map()` method because I want to transform every element in the array and return a new array with the transformed values.

On each iteration, I call `toUpperCase()` on the current string.

This converts each name to uppercase while keeping the original array unchanged.

Finally, `map()` returns the new array.

The time complexity is O(n) because `map()` processes every element in the array once.

The space complexity is O(n) because it creates a new array whose size grows with the size of the input array. */
