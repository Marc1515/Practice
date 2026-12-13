/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
  const numbers = new Map();

  for (let i = 0; i < nums.length; i++) {
    const difference = target - nums[i];
    if (numbers.has(difference)) {
      return [numbers.get(difference), i];
    }

    numbers.set(nums[i], i);
  }
};

console.log(twoSum([2, 7, 11, 15], 9));

/**
 * Explanation:
 * Uses a Map to find two numbers whose sum equals the target.
 *
 * For each number, calculates the complement (target - current number)
 * and checks whether it was previously stored in the Map.
 *
 * If the complement exists, returns its stored index and the
 * current index. Otherwise, stores the current number and its index.
 *
 * Checking before inserting prevents using the same element twice.
 *
 * Time Complexity: O(n) average
 * Each element is visited once, and Map operations take O(1)
 * average time.
 *
 * Space Complexity: O(n)
 * The Map can store up to n elements in the worst case.
 */
