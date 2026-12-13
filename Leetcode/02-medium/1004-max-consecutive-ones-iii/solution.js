/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestOnes = function (nums, k) {
  let left = 0;
  let zeros = 0;
  let longest = 0;

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] === 0) {
      zeros++;
    }

    while (zeros > k) {
      if (nums[left] === 0) {
        zeros--;
      }
      left++;
    }

    const newLength = right - left + 1;

    if (longest < newLength) {
      longest = newLength;
    }
  }

  return longest;
};

console.log(longestOnes([1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2)); // 6
console.log(longestOnes([1, 0, 1, 0, 1], 1)); // 3
console.log(longestOnes([1, 1, 0, 1, 1, 1], 0)); // 3
console.log(longestOnes([0, 0, 0], 2)); // 2
console.log(longestOnes([1, 1, 1], 0)); // 3
console.log(longestOnes([0, 0, 0], 0)); // 0
console.log(longestOnes([0, 0, 0], 3)); // 3
console.log(longestOnes([1, 0, 0, 1, 1], 1)); // 3

/**
 * Explanation:
 * This solution finds the maximum number of
 * consecutive ones after flipping at most k zeros
 * using a Variable-Size Sliding Window.
 *
 * The right pointer expands the window by
 * traversing the array.
 *
 * Whenever a zero enters the window, the zeros
 * counter is incremented.
 *
 * If the number of zeros exceeds k, the window
 * is reduced from the left until it becomes valid.
 *
 * Whenever a zero leaves the window, the zeros
 * counter is decremented.
 *
 * Once the window is valid, its length is
 * calculated using right - left + 1.
 *
 * The longest variable is updated whenever the
 * current window exceeds the previous maximum.
 *
 * The original array is never modified.
 *
 * Time Complexity: O(n)
 * Each element enters and leaves the window
 * at most once.
 * Both pointers only move forward.
 *
 * Space Complexity: O(1)
 * Only a fixed number of variables are used,
 * regardless of the input size.
 */
