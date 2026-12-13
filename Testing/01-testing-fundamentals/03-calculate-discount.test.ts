import { test, expect } from "vitest";
import { calculateDiscount } from "./03-calculate-discount";

test("should return the same value if the argument is less than 100", () => {
  const result = calculateDiscount(50);

  expect(result).toBe(50);
});

test("should return the value with 20% of discount if the argument is greater than 100", () => {
  const result = calculateDiscount(200);

  expect(result).toBe(160);
});

test("should return the value with 20% of discount if the argument is equal to 100", () => {
  const result = calculateDiscount(100);

  expect(result).toBe(80);
});

test("should return the same value if the argument is less than 100", () => {
  const result = calculateDiscount(99.99);

  expect(result).toBe(99.99);
});

/**
 * Explanation:
 * These tests verify the behavior of the `calculateDiscount` function
 * around the €100 discount threshold.
 *
 * Test 1 checks a value clearly below the threshold:
 * - Input: 50
 * - Expected result: 50
 * - No discount should be applied.
 *
 * Test 2 checks a value clearly above the threshold:
 * - Input: 200
 * - Expected result: 160
 * - A 20% discount should be applied.
 *
 * Test 3 checks the exact boundary value:
 * - Input: 100
 * - Expected result: 80
 * - The discount must apply because the rule says €100 or more.
 *
 * Test 4 checks a value just below the boundary:
 * - Input: 99.99
 * - Expected result: 99.99
 * - No discount should be applied.
 *
 * The boundary tests are especially important because they verify that
 * the implementation correctly distinguishes between values below 100
 * and values equal to or greater than 100.
 *
 * Time Complexity: O(1)
 * Each test executes a constant number of operations.
 *
 * Space Complexity: O(1)
 * Each test only stores a constant amount of data.
 */
