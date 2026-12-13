function reverseString(text) {
  let reversed = "";

  for (let i = text.length - 1; i >= 0; i--) {
    reversed = reversed + text[i];
  }

  return reversed;
}
console.log(reverseString("hello"));

/* As primitive values are immutable, first I create a new variable to store the reversed string.

Then I use a `for` loop starting from the last index of the string. I keep iterating while the index is greater than or equal to 0, decreasing the index by one on each iteration.

For each iteration, I add the current character to the `reversed` variable.

The time complexity is O(n) because we iterate through the string once.

The space complexity is O(n) because we create a new string containing the same number of characters as the original string. */
