function isValid(s: string): boolean {
  const stack: string[] = [];

  const parentheses: Record<string, string> = {
    "(": ")",
    "[": "]",
    "{": "}",
  };

  for (let i = 0; i < s.length; i++) {
    if (parentheses[s[i]]) {
      stack.push(s[i]);
    } else {
      const lastOpening = stack.pop();

      if (lastOpening === undefined) return false;

      const expectingClosing = parentheses[lastOpening];

      if (s[i] !== expectingClosing) return false;
    }
  }

  return stack.length === 0;
}

console.log(isValid("([])"));

export {};

/**
 * Explanation:
 * Validates a string of brackets using a stack (LIFO).
 *
 * Uses a Record<string, string> to map opening brackets
 * to their corresponding closing brackets.
 *
 * Iterates through the input string. Opening brackets are
 * pushed onto the stack.
 *
 * When a closing bracket is found, the last opening bracket
 * is removed using pop(). If the stack is empty, returns false.
 *
 * TypeScript narrows the result of pop() from
 * string | undefined to string after checking for undefined.
 *
 * The expected closing bracket is then compared with the
 * current character. If they differ, returns false.
 *
 * Finally, returns true only if the stack is empty,
 * meaning all brackets were properly closed.
 *
 * Time Complexity: O(n)
 * Each character is processed once, and stack operations
 * take constant time.
 *
 * Space Complexity: O(n)
 * The stack may store up to n opening brackets.
 */
