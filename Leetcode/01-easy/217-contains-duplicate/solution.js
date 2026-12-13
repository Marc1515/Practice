/**
 * @param {number[]} nums
 * @return {boolean}
 */
/* var containsDuplicate = function (nums) {
  const nonDuplicates = new Set(nums);

  return nums.length !== nonDuplicates.size;
};

console.log(containsDuplicate([1, 2, 3, 1])); */

/**
 * Explanation:
 * This solution uses a Set to detect duplicate elements
 * in an array.
 *
 * A Set only stores unique values, automatically removing
 * duplicate elements when it is created from the array.
 *
 * The size of the Set is compared with the length of
 * the original array.
 *
 * If both values are different, the array contains
 * at least one duplicate, so the function returns true.
 * Otherwise, it returns false.
 *
 * Time Complexity: O(n)
 * Creating the Set requires traversing the input array
 * once, with constant-time insertion on average.
 * Comparing the sizes takes O(1) time.
 *
 * Space Complexity: O(n)
 * In the worst case, all elements are unique,
 * so the Set stores all n elements.
 */

var containsDuplicate = function (nums) {
  const checker = new Set();

  for (let i = 0; i < nums.length; i++) {
    if (checker.has(nums[i])) {
      return true;
    }
    checker.add(nums[i]);
  }
  return false;
};

console.log(containsDuplicate([1, 2, 3, 4]));

/**
 * Explanation:
 * This solution uses the Hash Set pattern to detect
 * duplicate elements in an array.
 *
 * It initializes an empty Set to store previously
 * encountered elements.
 *
 * During each iteration, it checks whether the current
 * element already exists in the Set using the has() method.
 *
 * If the element exists, the function immediately returns
 * true, avoiding unnecessary iterations.
 *
 * Otherwise, the element is added to the Set.
 *
 * If the entire array is processed without finding any
 * duplicates, the function returns false.
 *
 * Time Complexity: O(n) on average
 * In the worst input case, the entire array is traversed.
 * Set lookup and insertion take O(1) time on average.
 * In the best case, a duplicate is found in the first
 * two elements, resulting in O(1) time complexity.
 *
 * Space Complexity: O(n)
 * In the worst case, all elements are unique and the
 * Set stores all n elements.
 * In the best case, only one element is stored,
 * resulting in O(1) space complexity.
 */
