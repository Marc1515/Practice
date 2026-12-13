function startsWithAdmin(text) {
  return text.startsWith("admin_");
}

console.log(startsWithAdmin("admin_marc"));

/* I use the `startsWith()` method because I want to check whether a string begins with a specific sequence of characters.

I check whether the username starts with `"admin_"`.

`startsWith()` returns `true` if the string begins with that value and `false` otherwise.

The time complexity is O(k), where k is the length of the prefix being checked.

The space complexity is O(1) because no new data structure is created. */
