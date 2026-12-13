/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {
  let left = 0;

  for (let right = 1; right < nums.length; right++) {
    if (nums[left] !== nums[right]) {
      left++;
      nums[left] = nums[right];
    }
  }

  return left + 1;
};

const nums = [1, 1, 2, 2, 3, 4, 4];

console.log(removeDuplicates(nums)); // 4
console.log(nums); // [1, 2, 3, 4, _, _, _]

/**
 * Explanation:
 * This solution removes duplicates from a sorted array
 * in-place using the Two Pointers technique.
 *
 * The left pointer represents the position of the last
 * correctly placed unique element.
 *
 * The right pointer traverses the array, searching for
 * elements that differ from the current unique element.
 *
 * Whenever a new unique element is found, the left
 * pointer is incremented and the new value is copied
 * into that position.
 *
 * Since the array is sorted, duplicate elements are
 * always adjacent, eliminating the need for additional
 * data structures.
 *
 * Finally, left + 1 returns the total number of unique
 * elements because array indices start at zero.
 *
 * Time Complexity: O(n)
 * The array is traversed once, performing constant-time
 * operations in each iteration.
 *
 * Space Complexity: O(1)
 * Only two pointers are used, and the original array
 * is modified in-place without allocating extra arrays.
 */
