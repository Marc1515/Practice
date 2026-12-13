function countWords(text) {
  return text.split(" ").length;
}

console.log(countWords("JavaScript is fun"));

/* I use `split(" ")` to divide the sentence into an array of words using spaces as separators.

Then I use the `length` property to count how many elements are in the resulting array.

The time complexity is O(n) because JavaScript needs to process the entire string.

The space complexity is O(n) because `split()` creates a new array containing the words. */
