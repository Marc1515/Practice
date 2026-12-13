/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
  const stack = [];

  const parentheses = {
    "(": ")",
    "[": "]",
    "{": "}",
  };

  for (let i = 0; i < s.length; i++) {
    if (parentheses[s[i]]) {
      stack.push(s[i]);
    } else {
      const lastOpening = stack.pop(); // [
      const expectedClosing = parentheses[lastOpening]; // ]

      if (s[i] !== expectedClosing) {
        return false;
      }
    }
  }

  return stack.length === 0;
};

console.log(isValid(")))"));

/**
 * Explanation:
 * Validates a string of parentheses using a stack (LIFO).
 *
 * Uses an object to map each opening bracket to its
 * corresponding closing bracket.
 *
 * Iterates through the string. When an opening bracket is
 * found, it is pushed onto the stack.
 *
 * When a closing bracket is found, the last opening bracket
 * is removed from the stack using pop().
 *
 * If the current closing bracket does not match the expected
 * closing bracket, the function immediately returns false.
 *
 * After processing all characters, the function returns true
 * only if the stack is empty, meaning all brackets were closed.
 *
 * Time Complexity: O(n)
 * Each character is processed once, with constant-time
 * stack operations.
 *
 * Space Complexity: O(n)
 * The stack may contain up to n opening brackets.
 */
