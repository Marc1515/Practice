/*
Exercise 2 — Valid Anagram

Create a function called validAnagram that receives two strings.

The function must return true if the second string is an anagram
of the first string.

An anagram contains exactly the same characters with exactly
the same frequency, but they can appear in a different order.

Rules:
- Do not use sort().
- Try to use only one frequency object.
- The comparison must be case-sensitive.

Examples:

"listen" and "silent"
-> true

"hello" and "ollhe"
-> true

"hello" and "world"
-> false

"aaz" and "zza"
-> false
*/

function validAnagram(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  const frequency = {};

  for (let i = 0; i < str1.length; i++) {
    if (!frequency[str1[i]]) {
      frequency[str1[i]] = 1;
    } else {
      frequency[str1[i]]++;
    }
  }

  for (let i = 0; i < str2.length; i++) {
    if (!frequency[str2[i]]) {
      return false;
    }
    frequency[str2[i]]--;
  }

  return true;
}

console.log(validAnagram("listen", "silent"));
console.log(validAnagram("hello", "ollhe"));
console.log(validAnagram("hello", "world"));
console.log(validAnagram("aaz", "zza"));
console.log(validAnagram("", ""));

/*
Expected output:

true
true
false
false
true
*/
