function isIsomorphic(s: string, t: string): boolean {
  const checker = new Map<string, string>();
  const usedChar = new Set<string>();

  for (let i = 0; i < s.length; i++) {
    const charS = s[i];
    const charT = t[i];

    if (checker.has(charS)) {
      const valueToCheck = checker.get(charS);

      if (valueToCheck !== charT) return false;
    } else {
      if (usedChar.has(charT)) return false;

      usedChar.add(charT);

      checker.set(charS, charT);
    }
  }

  return true;
}

console.log(isIsomorphic("egg", "add")); // true
console.log(isIsomorphic("foo", "bar")); // false
console.log(isIsomorphic("paper", "title")); // true
console.log(isIsomorphic("badc", "baba")); // false
console.log(isIsomorphic("ab", "aa")); // false
console.log(isIsomorphic("abc", "abc")); // true
console.log(isIsomorphic("a", "b")); // true

export {};

/**
 * Explanation:
 * This solution determines whether two strings are
 * isomorphic using a Map and a Set.
 *
 * The Map stores character relationships between
 * the first and second strings.
 *
 * The Set tracks the characters in the second
 * string that have already been assigned.
 *
 * If a character already exists in the Map,
 * its associated value must match the current
 * target character.
 *
 * Otherwise, the Set ensures that the target
 * character has not already been assigned
 * to another character.
 *
 * If either condition is violated, the function
 * immediately returns false.
 *
 * If all characters are processed successfully,
 * the function returns true.
 *
 * Time Complexity: O(n)
 * Both strings are traversed simultaneously once.
 * Map and Set operations take O(1) expected time.
 *
 * Space Complexity: O(1)
 * Both data structures store a limited number
 * of distinct ASCII characters, regardless
 * of the input length.
 */
