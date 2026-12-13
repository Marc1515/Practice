/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void}
 */
var merge = function (nums1, m, nums2, n) {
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
};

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

/**
 * Explanation:
 * This solution merges two sorted arrays in-place
 * using three pointers and backward traversal.
 *
 * The pointer i represents the last unprocessed
 * valid element of nums1.
 *
 * The pointer j represents the last unprocessed
 * element of nums2.
 *
 * The pointer k represents the next available
 * writing position in nums1.
 *
 * The algorithm compares the elements at i and j
 * and copies the larger value into position k.
 *
 * The corresponding reading pointer is decremented,
 * along with the writing pointer.
 *
 * If either array runs out of elements, the algorithm
 * processes the remaining elements from the other array.
 *
 * Short-circuit evaluation prevents comparisons
 * involving invalid array indices.
 *
 * Traversing backwards prevents overwriting elements
 * of nums1 that have not yet been processed.
 *
 * Time Complexity: O(m + n)
 * Each iteration processes one element, and the loop
 * performs m + n iterations.
 *
 * Space Complexity: O(1)
 * Only three pointers are used, and the original array
 * is modified in-place without additional storage.
 */
