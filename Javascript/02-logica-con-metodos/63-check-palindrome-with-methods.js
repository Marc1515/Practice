function isPalindromeWithMethods(word) {
  return word === word.split("").reverse().join("");
}

console.log(isPalindromeWithMethods("radar"));

/* I use `split("")` to convert the string into an array of characters.

Then I use `reverse()` to reverse the order of those characters.

After that, I use `join("")` to convert the array back into a string.

Finally, I compare the reversed string with the original string.

If both strings are equal, the word is a palindrome.

The time complexity is O(n) because the characters need to be split, reversed, and joined.

The space complexity is O(n) because new intermediate structures are created.
 */
