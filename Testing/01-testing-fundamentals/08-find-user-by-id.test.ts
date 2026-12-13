import { test, expect } from "vitest";
import { findUserById } from "./08-find-user-by-id";

const users = [
  { id: 1, name: "Marc" },
  { id: 2, name: "Pep" },
  { id: 3, name: "Cristina" },
];

const users2 = [
  { id: 10, name: "Marc" },
  { id: 25, name: "Pep" },
  { id: 38, name: "Cristina" },
];

test("should return the user with the matching id", () => {
  const result = findUserById(users, 1);

  expect(result).toEqual({ id: 1, name: "Marc" });
});

test("should return undefined if it doesn't find the id", () => {
  const result = findUserById(users, 0);

  expect(result).toBeUndefined();
});

test("should return undefined if the array is empty", () => {
  const result = findUserById([], 1);

  expect(result).toBeUndefined();
});

test("should return the user by id and not by index", () => {
  const result = findUserById(users2, 25);

  expect(result).toEqual({ id: 25, name: "Pep" });
});

/**
 * Explanation:
 * These tests verify that `findUserById` correctly searches users by their
 * `id` property and returns `undefined` when no matching user exists.
 *
 * Test 1 verifies a successful search:
 * - The function receives a list of users and the id `1`.
 * - It must return the user whose `id` is `1`.
 *
 * Test 2 verifies the behavior when the requested id does not exist:
 * - The function searches for id `0`.
 * - Since no user has that id, the expected result is `undefined`.
 *
 * Test 3 verifies the empty-array edge case:
 * - Searching inside an empty array must return `undefined`.
 *
 * Test 4 verifies that the search is based on the `id` property rather than
 * the position of the user inside the array.
 *
 * The ids `10`, `25`, and `38` do not correspond to array indexes, so a
 * position-based implementation would not behave correctly.
 *
 * `toEqual` is used to compare object contents.
 * `toBeUndefined` is used to explicitly verify that the result is
 * `undefined`.
 *
 * Time Complexity: O(n)
 * `find` may need to inspect every user in the array in the worst case.
 *
 * Space Complexity: O(1)
 * The function does not create a new data structure that grows with the
 * input size.
 */
