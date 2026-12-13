/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isSubsequence = function (s, t) {
  if (s.length > t.length) return false;

  let left = 0;

  for (let right = 0; right < t.length; right++) {
    if (s[left] === t[right]) {
      left++;
    }
  }

  return s.length === left;
};

console.log(isSubsequence("abc", "ahbgdc")); // true
console.log(isSubsequence("axc", "ahbgdc")); // false
console.log(isSubsequence("acb", "abc")); // false
console.log(isSubsequence("abc", "abc")); // true
console.log(isSubsequence("", "abc")); // true
console.log(isSubsequence("abc", "")); // false
console.log(isSubsequence("aaaa", "aa")); // false
console.log(isSubsequence("ace", "abcde")); // true

/**
 * Explanation:
 * This solution determines whether the first string
 * is a subsequence of the second string using
 * the Two Pointers technique.
 *
 * If the first string is longer than the second,
 * the function immediately returns false.
 *
 * The left pointer tracks the next character
 * to match in the first string, while the right
 * pointer traverses the second string.
 *
 * Whenever both characters match, the left
 * pointer advances.
 *
 * After traversing the second string, the function
 * checks whether the left pointer has reached
 * the length of the first string.
 *
 * Time Complexity: O(n)
 * Where n is the length of the second string.
 * The second string is traversed at most once.
 *
 * Space Complexity: O(1)
 * Only two pointers are used, regardless
 * of the input size.
 */
