function replaceWord(text, target, replacement) {
  return text.replace(target, replacement);
}

console.log(replaceWord("I like JavaScript", "JavaScript", "TypeScript"));

/* I use the `replace()` method because I want to replace part of a string with another value.

I pass the target text as the first argument and the replacement text as the second argument.

When using a normal string as the target, `replace()` replaces only the first occurrence.

The original string is not modified because strings are immutable in JavaScript.

The time complexity is O(n) because JavaScript may need to scan the string to find the target.

The space complexity is O(n) because `replace()` creates a new string. */
