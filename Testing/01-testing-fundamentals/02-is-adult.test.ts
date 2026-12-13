import { test, expect } from "vitest";
import { isAdult } from "./02-is-adult";

test("should return true if the value is greater than 18", () => {
  const result = isAdult(25);

  expect(result).toBe(true);
});

test("should return false if the value is less than 18", () => {
  const result = isAdult(15);

  expect(result).toBe(false);
});

test("should return true if the value is equal to 18", () => {
  const result = isAdult(18);

  expect(result).toBe(true);
});

/**
 * Explanation:
 * These tests verify the behavior of the `isAdult` function for three
 * different scenarios.
 *
 * Test 1 checks a value clearly above the limit:
 * - Input: 25
 * - Expected result: true
 *
 * Test 2 checks a value below the limit:
 * - Input: 15
 * - Expected result: false
 *
 * Test 3 checks the exact boundary value:
 * - Input: 18
 * - Expected result: true
 *
 * The third test is especially important because it verifies the boundary
 * condition of the rule. The requirement says that a person is considered
 * an adult at age 18 or older, so the implementation must use `>= 18`
 * instead of `> 18`.
 *
 * Each test verifies one specific behavior, which makes failures easier
 * to understand and diagnose.
 *
 * Time Complexity: O(1)
 * Each test performs a constant number of operations.
 *
 * Space Complexity: O(1)
 * Each test only stores a constant amount of data.
 */
