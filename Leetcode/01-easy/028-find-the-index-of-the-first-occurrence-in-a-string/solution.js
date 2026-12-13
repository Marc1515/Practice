/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function (haystack, needle) {
  if (haystack.length < needle.length) return -1;

  for (let i = 0; i <= haystack.length - needle.length; i++) {
    let goal = 0;
    for (let j = 0; j < needle.length; j++) {
      if (haystack[i + j] === needle[j]) {
        goal++;
      } else {
        break;
      }
    }
    if (goal === needle.length) {
      return i;
    }
  }

  return -1;
};

console.log(strStr("sadbutsad", "sad")); // 0
console.log(strStr("leetcode", "leeto")); // -1
console.log(strStr("hello", "ll")); // 2
console.log(strStr("aaaaa", "bba")); // -1
console.log(strStr("abc", "c")); // 2
console.log(strStr("abc", "abc")); // 0
console.log(strStr("aaa", "aaaa")); // -1
console.log(strStr("mississippi", "issip")); // 4
console.log(strStr("abcde", "ace")); // -1

/**
 * Explanation:
 * This solution finds the first occurrence of a
 * substring using Brute Force String Matching.
 *
 * If the needle is longer than the haystack,
 * the function immediately returns -1.
 *
 * The outer loop iterates through all possible
 * starting positions in the haystack.
 *
 * The inner loop compares consecutive characters
 * using haystack[i + j] and needle[j].
 *
 * The goal variable counts matching characters
 * and is reset for each new starting position.
 *
 * If a character does not match, the inner loop
 * terminates immediately using break.
 *
 * If all characters match, the starting index
 * is returned. Otherwise, the function returns -1
 * after checking all possible starting positions.
 *
 * Time Complexity: O(n * m)
 * Where n is the length of the haystack and
 * m is the length of the needle.
 *
 * More precisely, the worst-case complexity is
 * O((n - m + 1) * m) when n >= m.
 *
 * Space Complexity: O(1)
 * Only a fixed number of variables are used,
 * regardless of the input size.
 */
