/**
 Do not return anything, modify nums in-place instead.
 */
function moveZeroes(nums: number[]): void {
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
}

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

export {};

/**
 * Explanation:
 * This solution moves all zeroes to the end of the array
 * using the Two Pointers technique.
 *
 * The left pointer represents the next available position
 * for a non-zero element.
 *
 * The right pointer traverses the array searching for
 * non-zero elements.
 *
 * When a non-zero element is found, the function checks
 * whether both pointers reference different positions.
 *
 * If they do, the element is moved to the left position
 * and its original position is replaced with zero.
 *
 * The left pointer advances for every non-zero element,
 * even when no movement is required.
 *
 * This preserves the relative order of non-zero elements
 * and prevents overwriting correctly positioned values.
 *
 * The void return type indicates that the function
 * modifies the original array without returning a value.
 *
 * Time Complexity: O(n)
 * The array is traversed once, performing constant-time
 * operations in each iteration.
 *
 * Space Complexity: O(1)
 * Only two pointers are used, without allocating
 * additional data structures.
 */
