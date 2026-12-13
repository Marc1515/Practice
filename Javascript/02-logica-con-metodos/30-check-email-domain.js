function hasGmailDomain(text) {
  const domain = "@gmail.com";

  return text.endsWith(domain);
}

console.log(hasGmailDomain("marc@gmail.com"));

/* I use the `endsWith()` method because I want to check whether a string finishes with a specific sequence of characters.

I define `"@gmail.com"` as the domain and check whether the email ends with that value.

`endsWith()` returns `true` if the string ends with the specified text and `false` otherwise.

The time complexity is O(k), where k is the length of the suffix being checked.

The space complexity is O(1) because no new data structure is created. */
