/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function (target, nums) {
  let sum = 0;
  let left = 0;
  let minLength = Infinity;

  for (let right = 0; right < nums.length; right++) {
    let newLength = 0;

    sum += nums[right];

    while (sum >= target) {
      newLength = right - left + 1;

      if (newLength < minLength) {
        minLength = newLength;
      }

      sum -= nums[left];
      left++;
    }
  }

  if (minLength === Infinity) return 0;

  return minLength;
};

console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3])); // 2
console.log(minSubArrayLen(4, [1, 4, 4])); // 1
console.log(minSubArrayLen(11, [1, 1, 1, 1, 1, 1, 1, 1])); // 0
console.log(minSubArrayLen(15, [1, 2, 3, 4, 5])); // 5
console.log(minSubArrayLen(5, [5])); // 1
console.log(minSubArrayLen(6, [1, 2, 3, 4, 5])); // 2
console.log(minSubArrayLen(7, [8, 1, 2])); // 1
console.log(minSubArrayLen(10, [1, 2, 3])); // 0

/**
 * Explanation:
 * This solution finds the minimum length of a
 * contiguous subarray whose sum is greater than
 * or equal to the target using a Variable-Size
 * Sliding Window.
 *
 * The right pointer expands the window by adding
 * the current element to the accumulated sum.
 *
 * While the sum is greater than or equal to the
 * target, the current window length is calculated
 * using right - left + 1.
 *
 * The minimum length is updated before shrinking
 * the window from the left side.
 *
 * The minimum length is initialized to Infinity
 * to ensure that the first valid window becomes
 * the initial minimum.
 *
 * If no valid subarray is found, the function
 * returns 0. Otherwise, it returns the minimum
 * length found.
 *
 * This approach works because all array elements
 * are positive.
 *
 * Time Complexity: O(n)
 * Each element is added to and removed from
 * the window at most once.
 * Both pointers only move forward.
 *
 * Space Complexity: O(1)
 * Only a fixed number of variables are used,
 * regardless of the input size.
 */
