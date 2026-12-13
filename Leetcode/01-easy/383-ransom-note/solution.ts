function canConstruct(ransomNote: string, magazine: string): boolean {
  const checker = new Map<string, number>();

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
}

console.log(canConstruct("a", "b")); // false
console.log(canConstruct("aa", "ab")); // false
console.log(canConstruct("aa", "aab")); // true
console.log(canConstruct("abc", "cbad")); // true
console.log(canConstruct("aaa", "aa")); // false
console.log(canConstruct("hello", "olleh")); // true
console.log(canConstruct("hello", "helo")); // false

export {};

/**
 * Explanation:
 * This solution determines whether ransomNote can be
 * constructed using the characters available in magazine.
 *
 * A Map<string, number> stores the available frequency
 * of each character in magazine.
 *
 * The first loop counts the occurrences of each character.
 *
 * The second loop traverses ransomNote and decrements
 * the frequency of each required character.
 *
 * The nullish coalescing operator initializes missing
 * frequencies to zero.
 *
 * If a frequency becomes negative, the function
 * immediately returns false because there are not
 * enough occurrences of that character.
 *
 * If all required characters are successfully consumed,
 * the function returns true.
 *
 * Time Complexity: O(n + m)
 * Each string is traversed at most once, with
 * constant-time Map operations on average.
 *
 * Space Complexity: O(1)
 * The Map stores at most 26 distinct characters because
 * both strings contain only lowercase English letters.
 */
