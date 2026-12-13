function firstUniqChar(s: string): number {
  const checker = new Map<string, number>();

  for (let i = 0; i < s.length; i++) {
    const checkedValue = checker.get(s[i]) ?? 0;

    const newFrequency = checkedValue + 1;

    checker.set(s[i], newFrequency);
  }

  for (let i = 0; i < s.length; i++) {
    const value = checker.get(s[i]);

    if (value === 1) return i;
  }

  return -1;
}

console.log(firstUniqChar("leetcode")); // 0
console.log(firstUniqChar("loveleetcode")); // 2
console.log(firstUniqChar("aabb")); // -1
console.log(firstUniqChar("a")); // 0
console.log(firstUniqChar("aabbcdd")); // 4
console.log(firstUniqChar("aabccde")); // 2
console.log(firstUniqChar("zzyyxx")); // -1

export {};

/**
 * Explanation:
 * This solution finds the first non-repeating character
 * in a string using a Map<string, number>.
 *
 * The first loop counts the occurrences of each character.
 * The nullish coalescing operator initializes missing
 * frequencies to zero before incrementing them.
 *
 * The second loop traverses the original string from
 * left to right, checking the frequency of each character.
 *
 * When a character with a frequency of exactly one
 * is found, its index is immediately returned.
 *
 * If no unique character exists, the function returns -1.
 *
 * Time Complexity: O(n)
 * Two independent traversals are performed, with
 * constant-time Map operations on average.
 *
 * Space Complexity: O(1)
 * The Map stores at most 26 distinct characters because
 * the input contains only lowercase English letters.
 *
 * Without this constraint, the space complexity
 * would be O(k), where k is the number of distinct
 * characters in the string.
 */
