/* const cache = new Map<number, number>();

function fib(n: number): number {
  if (n === 0 || n === 1) return n;

  const cachedResult = cache.get(n);

  if (cachedResult !== undefined) {
    return cachedResult;
  }

  const result = fib(n - 1) + fib(n - 2);

  cache.set(n, result);

  return result;
}

console.log(fib(25));

export {}; */

/**
 * Explanation:
 * This solution calculates Fibonacci numbers using
 * recursion combined with memoization.
 *
 * A Map<number, number> stores previously calculated
 * results and ensures type safety.
 *
 * The base cases return n when it is either 0 or 1.
 *
 * Before performing recursive calls, the function
 * retrieves the cached result using Map.get().
 *
 * Type narrowing ensures that the cached result
 * is a number before returning it.
 *
 * If no cached result exists, the function calculates
 * it recursively, stores it in the Map, and returns it.
 *
 * Time Complexity: O(n) on average
 * Each distinct Fibonacci number is calculated once,
 * with constant-time Map operations on average.
 * Previously cached inputs require O(1) time.
 *
 * Space Complexity: O(n)
 * Both the cache and the recursive call stack
 * grow linearly with the input on a cold-cache call.
 *
 * Note:
 * The cache persists between function invocations.
 */

function fib(n: number): number {
  if (n === 0 || n === 1) return n;

  let previous = 0;
  let current = 1;

  for (let i = 1; i < n; i++) {
    const next = previous + current;

    previous = current;
    current = next;
  }

  return current;
}

console.log(fib(25));

export {};

/**
 * Explanation:
 * This solution calculates the Fibonacci number using
 * bottom-up dynamic programming with space optimization.
 *
 * The base cases return n when it is either 0 or 1.
 *
 * Two variables store the previous and current Fibonacci
 * numbers, initialized to 0 and 1 respectively.
 *
 * A loop calculates the next Fibonacci number by adding
 * the previous and current values.
 *
 * After each iteration, both variables are updated
 * to continue progressing through the sequence.
 *
 * Once the loop finishes, the current variable contains
 * the requested Fibonacci number.
 *
 * Time Complexity: O(n)
 * The loop performs n - 1 iterations, with constant-time
 * operations in each iteration.
 *
 * Space Complexity: O(1)
 * Only a fixed number of variables are used, regardless
 * of the input size.
 *
 * This approach avoids recursion, repeated calculations,
 * and additional data structures.
 */
