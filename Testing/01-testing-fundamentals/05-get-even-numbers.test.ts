import { test, expect } from "vitest";
import { getEvenNumbers } from "./05-get-even-numbers";

test("should return just the even numbers when we have even and odd numbers in the array", () => {
  const result = getEvenNumbers([1, 2, 3, 4, 5, 6]);

  expect(result).toEqual([2, 4, 6]);
});

test("should return an empty array if we have just odd numbers", () => {
  const result = getEvenNumbers([1, 3, 5, 7]);

  expect(result).toEqual([]);
});

test("should return all numbers when every number is even", () => {
  const result = getEvenNumbers([2, 4, 6]);

  expect(result).toEqual([2, 4, 6]);
});

test("should include zero because zero is even", () => {
  const result = getEvenNumbers([0, 2, 4, 6]);

  expect(result).toEqual([0, 2, 4, 6]);
});

test("should return an empty array when we have an empty array", () => {
  const result = getEvenNumbers([]);

  expect(result).toEqual([]);
});

/**
 * Explanation:
 * These tests verify that the `getEvenNumbers` function correctly filters
 * an array and returns only the even numbers.
 *
 * Test 1 checks a mixed array containing even and odd numbers:
 * - Input: [1, 2, 3, 4, 5, 6]
 * - Expected: [2, 4, 6]
 *
 * Test 2 checks an array containing only odd numbers:
 * - Input: [1, 3, 5, 7]
 * - Expected: []
 *
 * Test 3 checks an array containing only even numbers:
 * - Input: [2, 4, 6]
 * - Expected: [2, 4, 6]
 *
 * Test 4 verifies that zero is included because zero is an even number:
 * - Input: [0, 2, 4, 6]
 * - Expected: [0, 2, 4, 6]
 *
 * Test 5 checks the empty-array edge case:
 * - Input: []
 * - Expected: []
 *
 * `toEqual` is used instead of `toBe` because arrays are reference types.
 * `toEqual` compares the contents of the arrays, while `toBe` would compare
 * whether both values are the exact same reference in memory.
 *
 * Time Complexity: O(n)
 * `getEvenNumbers` uses `filter`, which checks each element once.
 *
 * Space Complexity: O(n)
 * In the worst case, every input number is even, so a new array containing
 * all n elements is created.
 */
