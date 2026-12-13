/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function (nums, val) {
  let left = 0;

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] !== val) {
      nums[left] = nums[right];

      left++;
    }
  }
  return left;
};

const nums1 = [3, 2, 2, 3];
console.log(removeElement(nums1, 3)); // 2
console.log(nums1); // [2, 2, _, _]

const nums2 = [0, 1, 2, 2, 3, 0, 4, 2];
console.log(removeElement(nums2, 2)); // 5
console.log(nums2); // [0, 1, 3, 0, 4, _, _, _]

const nums3 = [1, 1, 1];
console.log(removeElement(nums3, 1)); // 0

const nums4 = [1, 2, 3];
console.log(removeElement(nums4, 4)); // 3

const nums5 = [];
console.log(removeElement(nums5, 1)); // 0

/**
 * Explanation:
 * This solution removes all occurrences of a given value
 * from an array using the Two Pointers technique.
 *
 * The left pointer represents the next available position
 * for a valid element.
 *
 * The right pointer traverses the array, searching for
 * elements that are different from val.
 *
 * Whenever a valid element is found, it is copied to
 * the left position, and the left pointer is incremented.
 *
 * Elements beyond the valid portion of the array do not
 * need to be removed or modified.
 *
 * Finally, left is returned as the total number of
 * remaining valid elements.
 *
 * Time Complexity: O(n)
 * The array is traversed once, performing constant-time
 * operations in each iteration.
 *
 * Space Complexity: O(1)
 * Only two pointers are used, and the original array
 * is modified in-place without additional data structures.
 */
