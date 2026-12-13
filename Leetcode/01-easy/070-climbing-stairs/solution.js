/**
 * @param {number} n
 * @return {number}
 */

/* const cache = new Map();

var climbStairs = function (n) {
  if (n === 0 || n === 1) return 1;

  const cachedValue = cache.get(n);

  if (cachedValue !== undefined) return cachedValue;

  const result = climbStairs(n - 1) + climbStairs(n - 2);

  cache.set(n, result);

  return result;
};

console.log(climbStairs(1)); // 1
console.log(climbStairs(2)); // 2
console.log(climbStairs(3)); // 3
console.log(climbStairs(4)); // 5
console.log(climbStairs(5)); // 8
console.log(climbStairs(6)); // 13 */

/**
 * Explanation:
 * This solution calculates the number of distinct ways
 * to climb n stairs using recursion and memoization.
 *
 * The base cases return 1 when n is either 0 or 1,
 * because there is only one way to complete the climb.
 *
 * Each stair can be reached from either one stair
 * below or two stairs below.
 *
 * The function recursively calculates both possibilities
 * and returns the sum of their results.
 *
 * A shared Map stores previously calculated results,
 * preventing unnecessary repeated recursive calls.
 *
 * Before calculating a result, the function checks
 * whether it already exists in the cache.
 *
 * Time Complexity: O(n) on average
 * Each distinct subproblem is calculated at most once,
 * with constant-time Map operations on average.
 *
 * Space Complexity: O(n)
 * Both the cache and the recursive call stack grow
 * linearly with the input on a cold-cache call.
 */

var climbStairs = function (n) {
  let previous = 0;
  let current = 1;

  for (let i = 0; i < n; i++) {
    const next = previous + current;

    previous = current;
    current = next;
  }

  return current;
};

console.log(climbStairs(1)); // 1
console.log(climbStairs(2)); // 2
console.log(climbStairs(3)); // 3
console.log(climbStairs(4)); // 5
console.log(climbStairs(5)); // 8
console.log(climbStairs(6)); // 13

/**
 * Explanation:
 * This solution calculates the number of distinct ways
 * to climb n stairs using bottom-up dynamic programming
 * with space optimization.
 *
 * Two variables store the previous and current results,
 * initialized to 0 and 1 respectively.
 *
 * Each iteration calculates the next result by adding
 * the previous and current values.
 *
 * Both variables are then updated to continue progressing
 * through the sequence.
 *
 * After n iterations, the current variable contains
 * the total number of distinct ways to climb n stairs.
 *
 * Time Complexity: O(n)
 * The loop performs n iterations, with constant-time
 * operations in each iteration.
 *
 * Space Complexity: O(1)
 * Only a fixed number of variables are used, regardless
 * of the input size.
 *
 * This approach avoids recursion, memoization,
 * and additional data structures.
 */
