/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isIsomorphic = function (s, t) {
  const checker = new Map();
  const usedChars = new Set();

  for (let i = 0; i < s.length; i++) {
    const charS = s[i];
    const charT = t[i];

    if (checker.has(charS)) {
      const valueToCheck = checker.get(charS);

      if (valueToCheck !== charT) return false;
    } else {
      if (usedChars.has(charT)) return false;

      usedChars.add(charT);

      checker.set(charS, charT);
    }
  }

  return true;
};

console.log(isIsomorphic("egg", "add")); // true
console.log(isIsomorphic("foo", "bar")); // false
console.log(isIsomorphic("paper", "title")); // true
console.log(isIsomorphic("badc", "baba")); // false
console.log(isIsomorphic("ab", "aa")); // false
console.log(isIsomorphic("abc", "abc")); // true
console.log(isIsomorphic("a", "b")); // true

/**
 * Explanation:
 * This solution determines whether two strings are
 * isomorphic using a Map and a Set.
 *
 * The Map stores the relationship between characters
 * from the first string and the second string.
 *
 * The Set keeps track of the characters in the
 * second string that have already been assigned.
 *
 * If a character already exists in the Map, its
 * associated value must match the current character
 * in the second string.
 *
 * Otherwise, the Set is checked to ensure that the
 * target character has not already been assigned
 * to a different character.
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
 * The Map and Set store at most 128 distinct ASCII
 * characters each, regardless of the input length.
 * Without a fixed character set, the space
 * complexity would be O(n) in the worst case.
 */
