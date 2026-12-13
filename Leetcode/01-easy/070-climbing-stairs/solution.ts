const cache = new Map<number, number>();

function climbStairs(n: number): number {
  if (n === 0 || n === 1) return 1;

  const cachedValue = cache.get(n);

  if (cachedValue !== undefined) return cachedValue;

  const result = climbStairs(n - 1) + climbStairs(n - 2);

  cache.set(n, result);

  return result;
}

console.log(climbStairs(6)); // 13

export {};

/**
 * Explanation:
 * This solution calculates the number of distinct ways
 * to climb n stairs using recursion and memoization.
 *
 * The base cases return 1 when n is either 0 or 1.
 *
 * A shared Map<number, number> stores previously
 * calculated results and ensures type safety.
 *
 * Type narrowing is used to verify that a cached
 * value exists before returning it.
 *
 * If the result is not cached, the function recursively
 * calculates the number of ways to climb n - 1 and
 * n - 2 stairs and adds their results.
 *
 * The calculated result is stored in the cache
 * before being returned.
 *
 * Time Complexity: O(n) on average
 * Each distinct subproblem is calculated at most once,
 * with constant-time Map operations on average.
 *
 * Space Complexity: O(n)
 * Both the cache and the recursive call stack grow
 * linearly with the input on a cold-cache call.
 */
