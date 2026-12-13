/**
 * @param {number} x
 * @return {boolean}
 */
/* var isPalindrome = function (x) {
  const reversedNumber = x.toString().split("").reverse().join("");

  return x === parseInt(reversedNumber);
};

console.log(isPalindrome(121)); */

/**
 * Explanation:
 * This solution converts the input number into a string,
 * splits it into an array of characters, reverses the array,
 * and joins the characters back into a string.
 *
 * Finally, it converts the reversed string into an integer
 * and compares it with the original number using strict equality.
 *
 * Time Complexity: O(d)
 * Converting, splitting, reversing, joining, and parsing
 * the number require linear time relative to its digits.
 *
 * Space Complexity: O(d)
 * Additional strings and an array of characters are created.
 *
 * Where d is the number of digits in the input number.
 */

var isPalindrome = function (x) {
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
};

console.log(isPalindrome(121));

/**
 * Explanation:
 * This solution determines whether an integer is a palindrome
 * using mathematical operations instead of string conversion.
 *
 * First, it returns false if the input is negative.
 * Then, it stores the original number for later comparison.
 *
 * Inside the while loop, it extracts the last digit using
 * the modulo operator, multiplies the reversed number by
 * 10, and adds the extracted digit.
 *
 * Math.trunc() is used to remove the last digit from the
 * input number after each iteration.
 *
 * Finally, it compares the original number with the
 * reversed number using strict equality.
 *
 * Time Complexity: O(d), equivalent to O(log n)
 * Each iteration removes one digit from the input number,
 * where d is the number of digits.
 *
 * Space Complexity: O(1)
 * Only a constant number of variables are used, without
 * creating additional strings, arrays, or data structures.
 */
