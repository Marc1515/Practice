function twoSum(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;

  while (right > left) {
    const sum = numbers[left] + numbers[right];

    if (sum === target) {
      return [left + 1, right + 1];
    }

    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  throw new Error("No matches to hit the target");
}

console.log(twoSum([2, 7, 11, 15], 9)); // [1, 2]
console.log(twoSum([2, 3, 4], 6)); // [1, 3]
console.log(twoSum([-1, 0], -1)); // [1, 2]
console.log(twoSum([1, 2, 3, 4, 6], 8)); // [2, 5]
console.log(twoSum([1, 1, 3, 4], 2)); // [1, 2]
console.log(twoSum([1, 2, 3, 4, 10], 14)); // [4, 5]

export {};

/**
 * Explanation:
 * Two pointers start at opposite ends of the sorted array.
 * If their sum is too small, advance left; if it is too large,
 * decrease right. Return one-based indices when the sum matches.
 * The sorted order makes each discarded candidate unnecessary.
 * The loop stops before the pointers meet or cross.
 * Throwing if no pair exists respects the return contract
 * without producing invalid indices.
 * 
 * Time Complexity: O(n)
 * Each unsuccessful iteration moves one pointer inward.
 * 
 * Space Complexity: O(1)
 * Only a constant number of variables are used.
 */
