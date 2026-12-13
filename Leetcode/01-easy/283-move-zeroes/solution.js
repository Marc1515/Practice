/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function (nums) {
  let left = 0;

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] !== 0) {
      if (left !== right) {
        nums[left] = nums[right];
        nums[right] = 0;
      }

      left++;
    }
  }
};
const nums1 = [0, 1, 0, 3, 12];
moveZeroes(nums1);
console.log(nums1); // [1, 3, 12, 0, 0]

const nums2 = [0];
moveZeroes(nums2);
console.log(nums2); // [0]

const nums3 = [1, 2, 3];
moveZeroes(nums3);
console.log(nums3); // [1, 2, 3]

const nums4 = [0, 0, 1, 2, 0, 3];
moveZeroes(nums4);
console.log(nums4); // [1, 2, 3, 0, 0, 0]

const nums5 = [0, 0, 0];
moveZeroes(nums5);
console.log(nums5); // [0, 0, 0]

const nums6 = [2, 1, 0, 4, 0, 3];
moveZeroes(nums6);
console.log(nums6); // [2, 1, 4, 3, 0, 0]

/**
 * Explanation:
 * This solution moves all zeroes to the end of the array
 * using the Two Pointers technique.
 *
 * The left pointer represents the next position where
 * a non-zero element should be placed.
 *
 * The right pointer traverses the array searching
 * for non-zero elements.
 *
 * Whenever a non-zero element is found, it is moved
 * to the left position if both pointers are different.
 *
 * The original position is then replaced with zero.
 *
 * The left pointer advances for every non-zero element,
 * even when no movement is necessary.
 *
 * This preserves the relative order of non-zero elements
 * and modifies the original array in-place.
 *
 * Time Complexity: O(n)
 * The array is traversed once, performing constant-time
 * operations in each iteration.
 *
 * Space Complexity: O(1)
 * Only two pointers are used without allocating
 * additional data structures.
 */
