function containsDuplicate(nums: number[]): boolean {
  const checker = new Set<number>();

  for (let i = 0; i < nums.length; i++) {
    if (checker.has(nums[i])) {
      return true;
    }
    checker.add(nums[i]);
  }

  return false;
}

console.log(containsDuplicate([1, 2, 3, 1]));

export {};

/**
 * Explanation:
 * This solution uses the Hash Set pattern to detect
 * duplicate elements in an array.
 *
 * An empty Set of type number is initialized to store
 * previously encountered elements while ensuring type safety.
 *
 * During each iteration, the has() method checks whether
 * the current element already exists in the Set.
 *
 * If a duplicate is found, the function immediately
 * returns true. Otherwise, the element is added to the Set.
 *
 * If the loop finishes without finding any duplicates,
 * the function returns false.
 *
 * Time Complexity: O(n) on average
 * The array is traversed at most once, with O(1) average
 * time for Set lookup and insertion.
 * Best case: O(1), when the first two elements are equal.
 *
 * Space Complexity: O(n)
 * In the worst case, all elements are unique and the
 * Set stores all n elements.
 * Best case: O(1), when an immediate duplicate is found.
 */
