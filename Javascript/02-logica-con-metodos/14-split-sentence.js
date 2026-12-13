function splitSentence(text) {
  return text.split(" ");
}

console.log(splitSentence("hello world"));

/* I use the `split()` method because it divides a string into multiple parts and returns those parts inside a new array.

I pass a space `" "` as the separator, so the string is split every time a space is found.

Each word becomes a separate element in the resulting array.

Finally, I return the new array.

The time complexity is O(n) because `split()` processes the characters in the input string.

The space complexity is O(n) because it creates a new array containing the parts of the original string. */
