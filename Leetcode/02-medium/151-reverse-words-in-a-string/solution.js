/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function (s) {
  let right = s.length - 1;
  let left = s.length - 1;
  let newStr = "";

  while (left >= 0) {
    while (s[right] === " ") {
      right--;
    }

    if (right < 0) {
      break;
    }

    left = right;

    while (s[left] !== " " && left >= 0) {
      left--;
    }

    const word = s.slice(left + 1, right + 1);

    if (newStr.length > 0) {
      newStr += " " + word;
    } else {
      newStr += word;
    }

    right = left;
  }

  return newStr;
};

console.log(reverseWords("the sky is blue")); // "blue is sky the"
console.log(reverseWords("  hello world  ")); // "world hello"
console.log(reverseWords("a good   example")); // "example good a"
console.log(reverseWords("hello")); // "hello"
console.log(reverseWords("   hello   ")); // "hello"
console.log(reverseWords("a b c")); // "c b a"
console.log(reverseWords("  a   b   c  ")); // "c b a"
console.log(reverseWords("a")); // "a"

/**
 * Explanation:
 * This solution reverses the order of words in a
 * string using Two Pointers and Backward Traversal.
 *
 * The right pointer moves backwards to skip spaces
 * and identify the end of the current word.
 *
 * The left pointer starts at the same position
 * and moves backwards until a space or the
 * beginning of the string is reached.
 *
 * The word is extracted using slice() and appended
 * to the resulting string.
 *
 * A single space is added before each word,
 * except for the first one.
 *
 * The right pointer is then updated to the left
 * pointer's position to process the next word.
 *
 * If no characters remain after skipping spaces,
 * the outer loop terminates.
 *
 * Time Complexity: O(n)
 * The traversal and substring extraction require
 * linear time, assuming efficient string concatenation.
 * Repeated string copying could increase the worst-case
 * time complexity to O(n^2).
 *
 * Space Complexity: O(n)
 * The resulting string and extracted substrings
 * require space proportional to the input length.
 */
