function replaceAllWords(text, target, replacement) {
  return text.replaceAll(target, replacement);
}

console.log(replaceAllWords("hello world world", "world", "JavaScript"));

/* I use the `replaceAll()` method because I want to replace every occurrence of a specific substring.

I pass the target text as the first argument and the replacement text as the second argument.

Unlike `replace()`, which replaces only the first occurrence when using a normal string, `replaceAll()` replaces all matching occurrences.

The original string is not modified because strings are immutable in JavaScript.

The time complexity is O(n) because JavaScript needs to scan the string.

The space complexity is O(n) because a new string is created. */
