import { test, expect } from "vitest";
import { addItem } from "./07-add-item";

test("should return a new array with the same values plus the new value", () => {
  const result = addItem(["a", "b", "c"], "d");

  expect(result).toEqual(["a", "b", "c", "d"]);
});

test("should return a new array with the new value", () => {
  const result = addItem([], "5");

  expect(result).toEqual(["5"]);
});

test("should return a new array with the new value but without changing the original array", () => {
  const original = ["1", "2", "3"];
  addItem(original, "4");

  expect(original).toEqual(["1", "2", "3"]);
});

test("should return a new array with the new value where result is not the same reference", () => {
  const original = ["1", "2", "3"];
  const result = addItem(original, "4");

  expect(result).not.toBe(original);
});

/**
 * Explanation:
 * These tests verify both the returned value and the immutability behavior
 * of the `addItem` function.
 *
 * Test 1 checks that a new item is added to an existing array:
 * - Input: ["a", "b", "c"], "d"
 * - Expected: ["a", "b", "c", "d"]
 *
 * Test 2 checks that the function works with an empty array:
 * - Input: [], "5"
 * - Expected: ["5"]
 *
 * Test 3 verifies that the original array is not mutated.
 * After calling `addItem(original, "4")`, the original array must still
 * contain exactly ["1", "2", "3"].
 *
 * `toEqual` is used because this test compares the contents of the array.
 *
 * Test 4 verifies that the returned array is a different reference from
 * the original array.
 *
 * `not.toBe(original)` confirms that the result is not the exact same
 * object in memory.
 *
 * This distinction is important:
 *
 * - `toEqual` compares values and structure.
 * - `toBe` compares identity/reference.
 *
 * A function could return the correct values while still mutating the
 * original array, so testing both behaviors gives stronger guarantees.
 *
 * Time Complexity: O(n)
 * `addItem` creates a new array containing all existing elements plus
 * the new item, so it must copy n elements.
 *
 * Space Complexity: O(n)
 * A new array is created containing the original n elements plus one
 * additional element.
 */
