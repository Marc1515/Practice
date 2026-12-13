function joinWords(words) {
  return words.join(" ");
}

console.log(joinWords(["hello", "world"]));

/* I use the `join()` method because it combines all the elements of an array into a single string.

I pass a space `" "` as the separator, so every word is separated by one space in the final result.

Finally, `join()` returns the complete string.

The time complexity is O(n) because `join()` processes all elements in the array.

The space complexity is O(n) because it creates a new string whose size grows with the total size of the input. */
