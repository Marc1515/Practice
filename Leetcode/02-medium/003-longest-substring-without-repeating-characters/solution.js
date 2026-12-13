/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
  const chars = new Set();

  let left = 0;
  let longest = 0;

  for (let right = 0; right < s.length; right++) {
    while (chars.has(s[right])) {
      chars.delete(s[left]);
      left++;
    }
    chars.add(s[right]);

    if (chars.size > longest) {
      longest = chars.size;
    }
  }

  return longest;
};

console.log(lengthOfLongestSubstring("abcabcbb")); // 3
console.log(lengthOfLongestSubstring("bbbbb")); // 1
console.log(lengthOfLongestSubstring("pwwkew")); // 3
console.log(lengthOfLongestSubstring("")); // 0
console.log(lengthOfLongestSubstring("a")); // 1
console.log(lengthOfLongestSubstring("abcdef")); // 6
console.log(lengthOfLongestSubstring("abba")); // 2
console.log(lengthOfLongestSubstring("dvdf")); // 3
console.log(lengthOfLongestSubstring("tmmzuxt")); // 5
console.log(lengthOfLongestSubstring(" ")); // 1

/**
 * Explanation:
 * This solution finds the length of the longest
 * substring without repeating characters using
 * a Variable-Size Sliding Window and a Set.
 *
 * The left pointer represents the beginning of
 * the window, while the right pointer expands it.
 *
 * The Set stores all unique characters within
 * the current window.
 *
 * If the current character already exists in the
 * Set, characters are removed from the left side
 * of the window until the duplicate is eliminated.
 *
 * The current character is then added to the Set.
 *
 * The longest variable is updated whenever the
 * current window exceeds the previous maximum.
 *
 * Time Complexity: O(n)
 * Each character is added to and removed from
 * the Set at most once.
 * Both pointers only move forward, and Set
 * operations take O(1) expected time.
 *
 * Space Complexity: O(min(n, k))
 * Where n is the length of the string and k is
 * the number of possible distinct characters.
 *
 * The Set stores only the unique characters
 * within the current window.
 */
