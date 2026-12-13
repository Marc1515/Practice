import { test, expect } from "vitest";
import { validatePassword } from "./09-validate-password";

test("should return an empty array if it gets a number and at least 8 characters", () => {
  const result = validatePassword("pasword5");

  expect(result).toHaveLength(0);
});

test("should return one error if it doesn't get at least 8 characters", () => {
  const result = validatePassword("word7");

  expect(result).toHaveLength(1);
  expect(result).toContain("Password must have at least 8 characters");
});

test("should return one error if it doesn't contain any number", () => {
  const result = validatePassword("newpasword");

  expect(result).toHaveLength(1);
  expect(result).toContain("Password must contain a number");
});

test("should return two errors if it doesn't contain any number and doesn't have at least 8 characters", () => {
  const result = validatePassword("pass");

  expect(result).toHaveLength(2);
  expect(result).toContain("Password must have at least 8 characters");
  expect(result).toContain("Password must contain a number");
});
