function containsWord(text, target) {
  return text.includes(target);
}

console.log(containsWord("I love JavaScript", "JavaScript"));

/* I use the `includes()` method because I want to check whether a string contains a specific substring.

I pass the target text as the argument.

If the target exists inside the string, `includes()` returns `true`. Otherwise, it returns `false`.

The time complexity is O(n) in the worst case because JavaScript may need to scan through the string.

The space complexity is O(1) because no new data structure is created. */
