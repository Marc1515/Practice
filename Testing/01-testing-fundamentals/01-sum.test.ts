import { test, expect } from "vitest";
import { sum } from "./01-sum";

test("should return 5 when adding 2 and 3", () => {
  const result = sum(2, 3);

  expect(result).toBe(5);
});

/**
 * Explanation:
 * This test verifies that the `sum` function returns the expected result
 * when it receives the values 2 and 3.
 *
 * It follows the Arrange-Act-Assert pattern:
 *
 * - Arrange: the input values 2 and 3 are prepared.
 * - Act: `sum(2, 3)` is executed and the result is stored.
 * - Assert: `expect(result).toBe(5)` checks that the actual result
 *   is exactly equal to the expected value.
 *
 * `test` defines a test case.
 * `expect` receives the actual value that we want to verify.
 * `toBe` is a matcher that checks strict equality between the actual
 * value and the expected value.
 *
 * Time Complexity: O(1)
 * The test performs a constant number of operations.
 *
 * Space Complexity: O(1)
 * The test only stores a constant amount of data.
 */
