/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function (ransomNote, magazine) {
  const checker = new Map();

  for (let i = 0; i < magazine.length; i++) {
    const checkedValue = checker.get(magazine[i]) ?? 0;

    const newFrequency = checkedValue + 1;

    checker.set(magazine[i], newFrequency);
  }

  for (let i = 0; i < ransomNote.length; i++) {
    const checkedValue = checker.get(ransomNote[i]) ?? 0;

    const newFrequency = checkedValue - 1;

    checker.set(ransomNote[i], newFrequency);

    if (newFrequency < 0) {
      return false;
    }
  }

  return true;
};

console.log(canConstruct("a", "b")); // false
console.log(canConstruct("aa", "ab")); // false
console.log(canConstruct("aa", "aab")); // true
console.log(canConstruct("abc", "cbad")); // true
console.log(canConstruct("aaa", "aa")); // false
console.log(canConstruct("hello", "olleh")); // true
console.log(canConstruct("hello", "helo")); // false

/**
 * Explanation:
 * This solution determines whether ransomNote can be
 * constructed using the characters available in magazine.
 *
 * The first loop uses a Map to count the occurrences
 * of each character in magazine.
 *
 * The second loop traverses ransomNote and decrements
 * the available frequency of each required character.
 *
 * The nullish coalescing operator initializes missing
 * character frequencies to zero.
 *
 * If a frequency becomes negative, there are not enough
 * available occurrences of that character, and the
 * function immediately returns false.
 *
 * If all required characters are successfully consumed,
 * the function returns true.
 *
 * Time Complexity: O(n + m)
 * Each string is traversed at most once, with
 * constant-time Map operations on average.
 * n and m represent the lengths of both strings.
 *
 * Space Complexity: O(1)
 * The Map stores at most 26 distinct characters because
 * both strings contain only lowercase English letters.
 */
