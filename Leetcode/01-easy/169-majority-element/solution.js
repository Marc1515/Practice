/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function (nums) {
  const checker = new Map();

  for (let i = 0; i < nums.length; i++) {
    const checkedValue = checker.get(nums[i]) ?? 0;

    const newFrequency = checkedValue + 1;

    checker.set(nums[i], newFrequency);

    if (newFrequency > nums.length / 2) return nums[i];
  }
};

console.log(majorityElement([3, 2, 3])); // 3
console.log(majorityElement([2, 2, 1, 1, 1, 2, 2])); // 2
console.log(majorityElement([1])); // 1
console.log(majorityElement([4, 4, 4, 2, 3])); // 4
console.log(majorityElement([-1, -1, 2])); // -1

/**
 * Explanation:
 * This solution finds the majority element using
 * a Map to store the frequency of each number.
 *
 * The array is traversed once, retrieving the current
 * frequency of each element.
 *
 * The nullish coalescing operator initializes the
 * frequency to zero when the element is not in the Map.
 *
 * The frequency is incremented and stored in the Map.
 *
 * Whenever a frequency exceeds half the array length,
 * the corresponding element is immediately returned.
 *
 * Since the problem guarantees that a majority element
 * exists, no additional traversal is required.
 *
 * Time Complexity: O(n) on average
 * The array is traversed at most once, with
 * constant-time Map operations on average.
 *
 * Space Complexity: O(n)
 * The Map may store a number of distinct elements
 * proportional to the input array size.
 */
