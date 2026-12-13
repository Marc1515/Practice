function findMaxAverage(nums: number[], k: number): number {
  let sum = 0;

  for (let i = 0; i < k; i++) {
    sum += nums[i];
  }

  let max = sum;

  for (let i = k; i < nums.length; i++) {
    sum -= nums[i - k];
    sum += nums[i];

    if (sum > max) {
      max = sum;
    }
  }

  return max / k;
}

console.log(findMaxAverage([1, 12, -5, -6, 50, 3], 4));

export {};

/**
 * Explanation:
 * This solution uses the Sliding Window pattern to find
 * the maximum average of a contiguous subarray of length k.
 *
 * First, it calculates the sum of the initial k elements
 * and initializes the maximum sum with this value.
 *
 * Then, it slides the window by subtracting the outgoing
 * element and adding the incoming element.
 *
 * After each iteration, it updates the maximum sum if
 * the current sum is greater.
 *
 * Finally, it divides the maximum sum by k to obtain
 * the maximum average.
 *
 * Time Complexity: O(n)
 * The first loop processes k elements, and the second
 * loop processes the remaining n - k elements.
 *
 * Space Complexity: O(1)
 * Only a constant number of variables are used, without
 * creating additional arrays or data structures.
 */
