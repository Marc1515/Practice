/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function (strs) {
  const firstWord = strs[0];
  let prefix = "";

  for (let j = 0; j < firstWord.length; j++) {
    for (let i = 1; i < strs.length; i++) {
      if (strs[i][j] !== firstWord[j]) {
        return prefix;
      }
    }
    prefix += firstWord[j];
  }

  return prefix;
};

console.log(longestCommonPrefix(["flower", "flow", "flight"]));
// "fl"

console.log(longestCommonPrefix(["dog", "racecar", "car"]));
// ""

console.log(longestCommonPrefix(["apple", "application", "app"]));
// "app"

console.log(longestCommonPrefix(["hello", "hello", "hello"]));
// "hello"

console.log(longestCommonPrefix(["hello"]));
// "hello"

console.log(longestCommonPrefix(["", "hello"]));
// ""

console.log(longestCommonPrefix(["abc", "ab", "abcd"]));
// "ab"

/**
 * Explanation:
 * This solution finds the longest common prefix
 * among an array of strings using Vertical Scanning.
 *
 * The first word is used as a reference for comparing
 * characters at the same position in every other word.
 *
 * The outer loop traverses the characters of the
 * first word, while the inner loop traverses
 * the remaining words.
 *
 * If a character does not match, or another word
 * has no character at that position, the accumulated
 * prefix is immediately returned.
 *
 * A character is appended to the prefix only after
 * confirming that every word contains the same
 * character at that position.
 *
 * Time Complexity: O(n * m)
 * Up to m character positions are compared across
 * n words, plus the possible terminating comparison
 * round, where m is the length of the shortest word.
 * This assumes amortized constant-time appending.
 *
 * Space Complexity: O(m)
 * The resulting prefix contains at most m characters.
 * Auxiliary space is O(1), excluding the output
 * and temporary string allocations.
 */
