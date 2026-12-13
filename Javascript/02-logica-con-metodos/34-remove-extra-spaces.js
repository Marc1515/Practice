function removeExtraSpaces(text) {
  return text.trim();
}

console.log(removeExtraSpaces("   hello world   "));

/* I use the `trim()` method because it removes whitespace from the beginning and the end of a string.

It does not remove spaces that are inside the text.

The original string is not modified because strings are immutable in JavaScript.

The time complexity is O(n) because JavaScript may need to inspect the characters at both ends of the string.

The space complexity is O(n) because `trim()` returns a new string. */
