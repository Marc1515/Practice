function createInitials(text) {
  return text
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

console.log(createInitials("Marc España Quinquilla"));

/* I use `split(" ")` to divide the full name into an array of words.

Then I use `map()` to transform each word into its first character.

After that, I use `join("")` to combine those characters into a single string.

Finally, I use `toUpperCase()` to make all initials uppercase.

The time complexity is O(n), where n is the total number of characters in the input string.

The space complexity is O(n) because `split()`, `map()`, and `join()` create new intermediate values. */
