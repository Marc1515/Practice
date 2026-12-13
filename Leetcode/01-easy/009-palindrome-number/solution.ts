function isPalindrome(x: number): boolean {
  if (x < 0) return false;

  const originalX = x;
  let reversed = 0;

  while (x !== 0) {
    const digit = x % 10;
    reversed *= 10;
    reversed += digit;
    x = Math.trunc(x / 10);
  }

  return originalX === reversed;
}

console.log(isPalindrome(121));

export {};

/**
 * Explanation:
 * This solution checks whether an integer is a palindrome
 * using mathematical operations without string conversion.
 *
 * Negative numbers are immediately rejected using an
 * early return.
 *
 * The original number is stored before reversing it.
 * During each iteration, the modulo operator extracts
 * the last digit, which is appended to the reversed
 * number by multiplying it by 10 and adding the digit.
 *
 * Math.trunc() removes the last digit from the input.
 * Once all digits have been processed, the original
 * number is compared with the reversed number.
 *
 * Time Complexity: O(d), equivalent to O(log n)
 * Each iteration removes one digit, where d is the
 * number of digits in the input.
 *
 * Space Complexity: O(1)
 * Only a constant number of variables are used,
 * regardless of the number of digits.
 */
