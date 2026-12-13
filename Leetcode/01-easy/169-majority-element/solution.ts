/* function majorityElement(nums: number[]): number {
  const checker = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const checkedValue = checker.get(nums[i]) ?? 0;

    const newFrequency = checkedValue + 1;

    checker.set(nums[i], newFrequency);

    if (newFrequency > nums.length / 2) return nums[i];
  }

  throw new Error("Majority element not found");
}

console.log(majorityElement([3, 2, 3])); // 3
console.log(majorityElement([2, 2, 1, 1, 1, 2, 2])); // 2
console.log(majorityElement([1])); // 1
console.log(majorityElement([4, 4, 4, 2, 3])); // 4
console.log(majorityElement([-1, -1, 2])); // -1

export {}; */

/**
 * Explanation:
 * This solution finds the majority element using
 * a Map<number, number> to store element frequencies.
 *
 * The array is traversed once, retrieving the previous
 * frequency of each element using Map.get().
 *
 * The nullish coalescing operator initializes missing
 * frequencies to zero.
 *
 * The frequency is incremented and stored in the Map.
 *
 * When the updated frequency exceeds half the array
 * length, the corresponding element is returned
 * immediately using an early return.
 *
 * If no majority element is found, an error is thrown
 * to handle inputs that violate the problem constraints
 * and satisfy TypeScript's return type requirements.
 *
 * Time Complexity: O(n) on average
 * The array is traversed at most once, with
 * constant-time Map operations on average.
 *
 * Space Complexity: O(n)
 * The Map may store a number of distinct elements
 * proportional to the input array size.
 */

function majorityElement(nums: number[]): number {
  let candidate = nums[0];
  let count = 0;

  for (let i = 0; i < nums.length; i++) {
    if (count === 0) {
      candidate = nums[i];
    }

    if (candidate === nums[i]) {
      count++;
    } else {
      count--;
    }
  }

  return candidate;
}

console.log(majorityElement([3, 2, 3])); // 3
console.log(majorityElement([2, 2, 1, 1, 1, 2, 2])); // 2
console.log(majorityElement([1])); // 1
console.log(majorityElement([4, 4, 4, 2, 3])); // 4
console.log(majorityElement([-1, -1, 2])); // -1

export {};

/**
 * Explanation:
 * This solution finds the majority element using
 * the Boyer-Moore Voting Algorithm.
 *
 * The candidate variable represents the potential
 * majority element, while count represents the
 * number of remaining uncancelled votes.
 *
 * Whenever count reaches zero, the current element
 * is selected as the new candidate.
 *
 * If the current element matches the candidate,
 * the counter is incremented. Otherwise, it is
 * decremented, effectively cancelling a vote.
 *
 * Since the majority element appears more than
 * half of the time, its occurrences cannot all
 * be cancelled by different elements.
 *
 * The final candidate is therefore the majority
 * element under the problem constraints.
 *
 * Time Complexity: O(n)
 * The array is traversed once, performing constant-time
 * operations in each iteration.
 *
 * Space Complexity: O(1)
 * Only a fixed number of variables are used,
 * regardless of the input array size.
 *
 * Note:
 * If a majority element is not guaranteed to exist,
 * an additional traversal is required to verify
 * the final candidate.
 */
