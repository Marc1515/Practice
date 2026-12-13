/**
 Do not return anything, modify nums1 in-place instead.
 */
function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  let i = m - 1;
  let j = n - 1;
  let k = nums1.length - 1;

  for (; k >= 0; k--) {
    if (j === -1 || (i > -1 && nums1[i] > nums2[j])) {
      nums1[k] = nums1[i];
      i--;
    } else {
      nums1[k] = nums2[j];
      j--;
    }
  }
}

const nums1 = [1, 2, 3, 0, 0, 0];
merge(nums1, 3, [2, 5, 6], 3);
console.log(nums1); // [1, 2, 2, 3, 5, 6]

const nums2 = [1];
merge(nums2, 1, [], 0);
console.log(nums2); // [1]

const nums3 = [0];
merge(nums3, 0, [1], 1);
console.log(nums3); // [1]

const nums4 = [4, 5, 6, 0, 0, 0];
merge(nums4, 3, [1, 2, 3], 3);
console.log(nums4); // [1, 2, 3, 4, 5, 6]

export {};

/**
 * Explanation:
 * This solution merges two sorted arrays in-place
 * using three pointers and backward traversal.
 *
 * The pointer i tracks the last unprocessed valid
 * element of nums1.
 *
 * The pointer j tracks the last unprocessed
 * element of nums2.
 *
 * The pointer k tracks the next available writing
 * position in nums1.
 *
 * The algorithm compares the current elements
 * and copies the larger value into position k.
 *
 * The corresponding reading pointer is decremented
 * after each assignment.
 *
 * Short-circuit evaluation ensures that array indices
 * are valid before comparing their elements.
 *
 * Traversing backwards prevents overwriting elements
 * that have not yet been processed.
 *
 * The void return type indicates that nums1 is
 * modified directly without returning a value.
 *
 * Time Complexity: O(m + n)
 * Each iteration processes one element, performing
 * constant-time operations.
 *
 * Space Complexity: O(1)
 * Only three pointers are used, without allocating
 * additional data structures.
 */
