/**
 * @param {number} n
 * @return {number}
 */
/* var fib = function (n) {
  if (n === 0 || n === 1) return n;

  return fib(n - 1) + fib(n - 2);
};

console.log(fib(2)); */

/**
 * Explanation:
 * This solution calculates the Fibonacci number using recursion.
 *
 * The base cases return n when it is either 0 or 1,
 * preventing further recursive calls.
 *
 * For any other value, the function recursively calculates
 * the two preceding Fibonacci numbers and returns their sum.
 *
 * Each recursive call continues until a base case is reached.
 * The results are then returned and combined through the
 * previous function calls.
 *
 * Time Complexity: O(2^n)
 * Each non-base recursive call generates two additional calls,
 * resulting in exponential growth and repeated calculations.
 *
 * Space Complexity: O(n)
 * The maximum depth of the recursive call stack grows
 * linearly with the input number.
 *
 * Note:
 * This solution is not optimal because it recalculates
 * previously computed Fibonacci numbers.
 */

const cache = new Map();

var fib = function (n) {
  if (n === 0 || n === 1) return n;

  if (cache.has(n)) {
    return cache.get(n);
  }

  const result = fib(n - 1) + fib(n - 2);

  cache.set(n, result);

  return result;
};

console.log(fib(25));

/**
 * Explanation:
 * This solution calculates the Fibonacci number using
 * recursion combined with memoization.
 *
 * A Map is used as a shared cache to store previously
 * calculated Fibonacci numbers.
 *
 * The base cases return n when it is either 0 or 1.
 *
 * Before performing recursive calls, the function checks
 * whether the result already exists in the cache.
 *
 * If it exists, the cached result is returned immediately,
 * avoiding unnecessary recursive calculations.
 *
 * Otherwise, the result is calculated recursively,
 * stored in the cache, and returned.
 *
 * Time Complexity: O(n) on average
 * Each distinct Fibonacci number is calculated at most
 * once, with constant-time Map operations on average.
 * Subsequent calls with cached inputs take O(1) time.
 *
 * Space Complexity: O(n)
 * The cache stores up to n Fibonacci results, and the
 * maximum depth of the recursive call stack is O(n).
 *
 * Note:
 * The cache is shared across recursive calls and persists
 * between separate function invocations.
 */
