/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) return mid;

    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
};

console.log(search([-1, 0, 3, 5, 9, 12], -1));

/**
 * Explanation:
 * Performs binary search on a sorted array to find
 * the index of the target value.
 *
 * Initializes two pointers, left and right, representing
 * the current search interval.
 *
 * While the interval is valid, calculates its middle index.
 * If the middle element equals the target, returns its index.
 *
 * If the middle element is smaller than the target, moves
 * the left pointer to mid + 1.
 * Otherwise, moves the right pointer to mid - 1.
 *
 * This eliminates mid of the remaining search interval
 * at each iteration.
 *
 * Returns -1 if the target is not found.
 *
 * Time Complexity: O(log n)
 * The search interval is halved on every iteration.
 *
 * Space Complexity: O(1)
 * Only a constant number of variables are used.
 */
