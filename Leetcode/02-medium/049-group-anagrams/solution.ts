function groupAnagrams(strs: string[]): string[][] {
  const checker = new Map<string, string[]>();

  for (let i = 0; i < strs.length; i++) {
    const word = strs[i];
    const sortedChars = strs[i].split("").sort().join("");

    const listToCheck = checker.get(sortedChars);

    if (listToCheck !== undefined) {
      listToCheck.push(word);
    } else {
      checker.set(sortedChars, [word]);
    }
  }

  const iterator = checker.values();

  return Array.from(iterator);
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
console.log(groupAnagrams([""])); // [[""]]
console.log(groupAnagrams(["a"])); // [["a"]]
console.log(groupAnagrams(["ab", "ba", "abc", "cab", "bca"]));
console.log(groupAnagrams(["aab", "aba", "baa", "abb"]));
console.log(groupAnagrams(["abc", "abc", "cba"]));

export {};

/**
 * Explanation:
 * Sort the characters of each word to generate a common key
 * for anagrams. Store groups of original words in a Map.
 * Map.get() returns string[] or undefined. The explicit check
 * narrows the type before push().
 * When the group exists, push() mutates the stored array
 * through its reference without copying it. Otherwise create
 * and store a new array. Array.from() converts the values
 * iterator into the required array of groups.
 * 
 * Time Complexity: O(n * (1 + k log(k + 1)))
 * Where n is the number of words and k is the maximum word
 * length, assuming O(k log k) sorting and expected constant
 * Map operations apart from key processing.
 * Appending takes O(1) amortized time.
 * 
 * Space Complexity: O(n * (k + 1))
 * The Map stores sorted keys and arrays of original words.
 * Temporary character arrays also require additional space.
 */
