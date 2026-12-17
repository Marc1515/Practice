/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxVowels = function (s, k) {
  let left = 0;
  let vowels = 0;
  let longest = 0;

  for (let right = 0; right < s.length; right++) {
    if (/[aeiou]/i.test(s[right])) {
      vowels++;
    }

    const subArrayLength = right - left + 1;

    if (subArrayLength === k) {
      if (vowels > longest) {
        longest = vowels;
      }

      if (longest === k) {
        return longest;
      }

      if (/[aeiou]/i.test(s[left])) {
        vowels--;
      }
      left++;
    }
  }

  return longest;
};

console.log(maxVowels("abciiidef", 3)); // 3
console.log(maxVowels("aeiou", 2)); // 2
console.log(maxVowels("leetcode", 3)); // 2
console.log(maxVowels("rhythms", 4)); // 0
console.log(maxVowels("a", 1)); // 1

/**
 * Explanation:
 * A fixed-size sliding window counts vowels in each substring
 * of length k. Add the incoming vowel, evaluate the complete
 * window, and remove the outgoing vowel before advancing left.
 * Return early if the maximum reaches k.
 * 
 * Time Complexity: O(n)
 * Each character enters and leaves the window at most once.
 * Each vowel check takes constant time.
 * 
 * Space Complexity: O(1)
 * Only a constant number of variables are used.
 */
