/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
/* var isAnagram = function (s, t) {
  if (s.length !== t.length) {
    return false;
  }

  const sFrequencies = {};

  for (let i = 0; i < s.length; i++) {
    if (sFrequencies[s[i]] === undefined) {
      sFrequencies[s[i]] = 1;
    } else {
      sFrequencies[s[i]] += 1;
    }
  }

  for (let i = 0; i < t.length; i++) {
    if (sFrequencies[t[i]] > 0) {
      sFrequencies[t[i]]--;
    } else {
      return false;
    }
  }

  return true;
};

console.log(isAnagram("anagram", "nagaram"));
console.log(isAnagram("car", "rat")); */

/**
 * Explanation:
 * Checks whether two strings are anagrams by counting
 * the frequency of each character.
 *
 * First, compares their lengths. If they differ, returns false.
 *
 * Then, iterates through the first string and stores the
 * frequency of each character in an object.
 *
 * Iterates through the second string, decreasing the stored
 * frequency of each character. If a character is missing or
 * its frequency is zero, returns false.
 *
 * If all characters are matched, returns true.
 *
 * Time Complexity: O(n)
 * Both strings are traversed once, resulting in linear time.
 *
 * Space Complexity: O(1)
 * The frequency object stores at most 26 lowercase English
 * letters, so the additional memory is constant.
 */

var isAnagram = function (s, t) {
  if (s.length !== t.length) {
    return false;
  }

  const sFrequencies = new Map();

  for (let i = 0; i < s.length; i++) {
    const count = sFrequencies.get(s[i]) ?? 0;

    sFrequencies.set(s[i], count + 1);
  }

  for (let i = 0; i < t.length; i++) {
    const count = sFrequencies.get(t[i]) ?? 0;

    if (count === 0) return false;

    sFrequencies.set(t[i], count - 1);
  }

  return true;
};

console.log(isAnagram("anagram", "nagaram"));
console.log(isAnagram("car", "rat"));

/**
 * Explanation:
 * Determines whether two strings are anagrams using a Map
 * to track character frequencies.
 *
 * First, checks whether both strings have the same length.
 * If their lengths differ, returns false immediately.
 *
 * Iterates through the first string and counts how many times
 * each character appears using Map.get() and Map.set().
 *
 * Then, iterates through the second string and decreases
 * the corresponding frequency for each character.
 *
 * If a character is missing or its remaining frequency is zero,
 * returns false. Otherwise, returns true after all characters
 * have been successfully matched.
 *
 * Time Complexity: O(n) average
 * Both strings are traversed once, with O(1) average
 * Map operations.
 *
 * Space Complexity: O(1)
 * The Map stores at most 26 distinct lowercase English letters.
 */
