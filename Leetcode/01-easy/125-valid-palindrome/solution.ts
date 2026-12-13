function isPalindrome(s: string): boolean {
  let left = 0;
  let right = s.length - 1;

  const regex = new RegExp("[a-z0-9]", "i");

  while (left < right) {
    if (!regex.test(s[left])) {
      left++;
      continue;
    }

    if (!regex.test(s[right])) {
      right--;
      continue;
    }

    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

console.log(isPalindrome("A man, a plan, a canal: Panama"));
console.log(isPalindrome("0P"));

export {};

/**
 * Explanation:
 * Checks whether a string is a palindrome using the two-pointer
 * technique without creating additional arrays or strings.
 *
 * Starts with two pointers at opposite ends of the input.
 * A regular expression identifies alphanumeric characters.
 *
 * If either pointer points to a non-alphanumeric character,
 * that pointer moves inward and the current iteration is skipped.
 *
 * Valid characters are compared in lowercase. If they differ,
 * the function immediately returns false.
 *
 * If all comparisons succeed, the function returns true.
 *
 * Time Complexity: O(n)
 * Each pointer moves inward and visits each character at most once.
 *
 * Space Complexity: O(1)
 * Only two pointers and a regular expression are stored.
 * No additional data structures proportional to the input are created.
 */
