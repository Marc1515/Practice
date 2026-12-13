function search(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) return mid;

    if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

console.log(search([-1, 0, 3, 5, 9, 12], 9));

export {};

/**
 * Explanation:
 * Uses iterative binary search to find a target in a sorted array.
 *
 * Initializes two pointers, left and right, representing the
 * boundaries of the current search interval.
 *
 * Calculates the middle index and compares its value with
 * the target. If they match, returns the middle index.
 *
 * If the middle value is smaller than the target, searches
 * the right half. Otherwise, searches the left half.
 *
 * Repeats until the target is found or the interval is empty.
 * Returns -1 if the target does not exist.
 *
 * TypeScript infers the types of local variables automatically,
 * so explicit annotations are only needed for the function
 * parameters and return type.
 *
 * Time Complexity: O(log n)
 * The search interval is reduced by half in each iteration.
 *
 * Space Complexity: O(1)
 * Only a constant number of variables are used.
 */
