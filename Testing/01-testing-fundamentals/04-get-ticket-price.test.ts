import { test, expect } from "vitest";
import { getTicketPrice } from "./04-get-ticket-price";

test("should return 0 if the argument is less than 5", () => {
  const result = getTicketPrice(4);

  expect(result).toBe(0);
});

test("should return 8 if the argument is exactly 5 and less than 18", () => {
  const result = getTicketPrice(5);

  expect(result).toBe(8);
});

test("should return 8 if the argument is greater or equal to 5 and less than 18", () => {
  const result = getTicketPrice(17);

  expect(result).toBe(8);
});

test("should return 15 if the argument is exactly 18", () => {
  const result = getTicketPrice(18);

  expect(result).toBe(15);
});

test("should return 15 if the argument is greater or equal to 18 and less than 65", () => {
  const result = getTicketPrice(64);

  expect(result).toBe(15);
});

test("should return 10 if the argument is greater or equal to 65", () => {
  const result = getTicketPrice(65);

  expect(result).toBe(10);
});

/**
 * Explanation:
 * These tests verify the behavior of the `getTicketPrice` function
 * around each age boundary.
 *
 * The function has four pricing ranges:
 * - Under 5 years old: €0
 * - From 5 to 17: €8
 * - From 18 to 64: €15
 * - 65 or older: €10
 *
 * The tests focus on the values immediately before and at each boundary:
 *
 * - 4 -> 0
 * - 5 -> 8
 * - 17 -> 8
 * - 18 -> 15
 * - 64 -> 15
 * - 65 -> 10
 *
 * This strategy verifies that each transition between pricing ranges
 * happens at exactly the correct value.
 *
 * Testing boundary values is important because comparison mistakes such as
 * using `>` instead of `>=`, or changing a limit by one value, often appear
 * at the edges of a range.
 *
 * Time Complexity: O(1)
 * Each test performs a constant number of operations.
 *
 * Space Complexity: O(1)
 * Each test only stores a constant amount of data.
 */
