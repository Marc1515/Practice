function hasValidPrefix(value) {
  return value.startsWith("USR-") || value.startsWith("ADM-");
}

console.log(hasValidPrefix("ADM-999"));

/* I use `startsWith()` to check whether the string begins with `"USR-"` or `"ADM-"`.

I combine both checks with the OR operator `||`.

If either condition is true, the function returns `true`.

If neither prefix matches, it returns `false`.

The time complexity is O(1) in this specific case because both prefixes have a fixed length.

The space complexity is O(1) because no new data structure is created. */
