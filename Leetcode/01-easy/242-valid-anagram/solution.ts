function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;

  const sFrequencies = new Map<string, number>();

  for (let i = 0; i < s.length; i++) {
    const charFrequency = sFrequencies.get(s[i]) ?? 0;

    sFrequencies.set(s[i], charFrequency + 1);
  }

  for (let i = 0; i < t.length; i++) {
    const charFrequency = sFrequencies.get(t[i]) ?? 0;

    if (charFrequency === 0) return false;

    sFrequencies.set(t[i], charFrequency - 1);
  }

  return true;
}

console.log(isAnagram("anagram", "nagaram"));
console.log(isAnagram("car", "rat"));

export {};

/**
 * Explanation:
 * Checks whether two strings are anagrams using a Map
 * to count character frequencies.
 *
 * First, compares the lengths of both strings.
 * If they differ, returns false immediately.
 *
 * Iterates through the first string and stores the frequency
 * of each character in a Map<string, number>.
 *
 * Then, iterates through the second string and decreases
 * the corresponding frequency for each character.
 *
 * If a character is missing or its frequency is zero,
 * returns false. Otherwise, returns true after all
 * characters have been matched.
 *
 * The nullish coalescing operator (??) provides a default
 * frequency of zero when Map.get() returns undefined.
 *
 * Time Complexity: O(n) average
 * Each string is traversed once, and Map operations
 * take O(1) average time.
 *
 * Space Complexity: O(1)
 * The Map stores at most 26 distinct lowercase English
 * letters, so the extra memory usage is constant.
 */
