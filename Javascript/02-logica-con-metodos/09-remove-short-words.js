function removeShortWords(words, target) {
  return words.filter((x) => x.length >= target);
}

console.log(removeShortWords(["cat", "house", "sun", "javascript"], 4));

/* I used the `filter()` method because I want to keep only the elements that satisfy a specific condition.

On each iteration, I check whether the length of the current word is greater than or equal to the minimum length received as the second parameter.

If the condition returns `true`, the word is included in the new array. Otherwise, it is excluded.

Finally, `filter()` returns the new array containing only the words that satisfy the condition.

The time complexity is O(n) because `filter()` processes every element in the input array once.

The space complexity is O(n) in the worst case because the new array may contain every element from the original array. */
