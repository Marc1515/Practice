import { test, expect } from "vitest";
import { divide } from "./06-divide";

test("should return an integer if we divide by two an even number", () => {
  const result = divide(6, 2);

  expect(result).toBe(3);
});

test("should return a decimal and negative number if we divide a decimal and negative number by two", () => {
  const result = divide(-2.5, 2);

  expect(result).toBe(-1.25);
});

test("should throw an error when dividing by zero", () => {
  expect(() => {
    divide(5, 0);
  }).toThrow("Cannot divide by zero");
});

test("should return zero if we divide zero by any number", () => {
  const result = divide(0, -7.5);

  expect(result).toBe(0);
});

/**
 * Explanation:
 * These tests verify the behavior of the `divide` function for normal
 * divisions, decimal and negative values, zero as the numerator, and
 * division by zero.
 *
 * The error test uses `toThrow` because the expected behavior is not a
 * returned value but an exception.
 *
 * `expect` receives a callback:
 *
 * `() => {
 *   divide(5, 0);
 * }`
 *
 * This is important because `divide(5, 0)` must not be executed before
 * `expect` can observe it. Vitest executes the callback internally and
 * verifies that it throws an error with the expected message.
 *
 * The test also checks the exact error message:
 * `Cannot divide by zero`.
 *
 * Time Complexity: O(1)
 * Each test performs a constant number of operations.
 *
 * Space Complexity: O(1)
 * Each test uses only a constant amount of additional memory.
 */
