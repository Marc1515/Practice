/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function (s) {
  let count = 0;

  for (let i = s.length - 1; i >= 0; i--) {
    if (s[i] !== " ") {
      count++;
    } else if (count > 0) {
      return count;
    }
  }

  return count;
};

console.log(lengthOfLastWord("Hello World")); // 5
console.log(lengthOfLastWord("   fly me   to   the moon  ")); // 4
console.log(lengthOfLastWord("luffy is still joyboy")); // 6
console.log(lengthOfLastWord("hello")); // 5
console.log(lengthOfLastWord("hello   ")); // 5
console.log(lengthOfLastWord("   hello")); // 5
console.log(lengthOfLastWord("a")); // 1
console.log(lengthOfLastWord("a b c   ")); // 1

/**
 * Explanation:
 * This solution finds the length of the last word
 * by traversing the string backwards.
 *
 * The loop starts at the last character and moves
 * towards the beginning of the string.
 *
 * Trailing spaces are ignored while the counter
 * is equal to zero.
 *
 * Whenever a non-space character is found,
 * the counter is incremented.
 *
 * If a space is encountered after counting at
 * least one character, the function immediately
 * returns the length of the last word.
 *
 * If the beginning of the string is reached,
 * the accumulated counter is returned.
 *
 * Time Complexity: O(n)
 * Where n is the length of the string.
 * In the worst case, the entire string is
 * traversed once.
 *
 * Space Complexity: O(1)
 * Only a fixed number of variables are used,
 * regardless of the input size.
 */
