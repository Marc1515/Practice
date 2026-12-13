function longestCommonPrefix(strs: string[]): string {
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
}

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

export {};

/**
 * Explanation:
 * This solution finds the longest common prefix
 * among an array of strings using Vertical Scanning.
 *
 * The first word is used as a reference.
 *
 * The outer loop traverses the characters of the
 * first word, while the inner loop compares each
 * character against the remaining words.
 *
 * If a character does not match, the accumulated
 * prefix is immediately returned.
 *
 * A character is appended only after confirming
 * that it matches across all words.
 *
 * Time Complexity: O(n * (m + 1))
 * Where n is the number of words and m is the
 * length of the shortest word.
 *
 * This includes a possible final comparison round
 * and assumes amortized constant-time string appending.
 *
 * Space Complexity: O(m)
 * The resulting prefix contains at most m characters.
 *
 * Auxiliary Space Complexity: O(1)
 * Only a fixed number of variables are used,
 * excluding the output and temporary string allocations.
 */
