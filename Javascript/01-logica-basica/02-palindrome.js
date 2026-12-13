function isPalindrome(str) {
  let reversed = "";

  for (i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
  }

  if (reversed == str) {
    return true;
  } else {
    return false;
  }
}

console.log(isPalindrome("radar"));

/* First, I create a new variable to store the reversed string.

Then I create a `for` loop. I initialize `i` with the length of the string minus 1 because indexes start at 0, so the last valid index is `str.length - 1`.

The loop continues while `i` is greater than or equal to 0, and after each iteration, `i` decreases by 1.

On each iteration, I add the current character to the `reversed` variable.

Finally, when the reversed string is complete, I compare it with the original string received as a parameter. If both strings are equal, the function returns `true`; otherwise, it returns `false`.

The time complexity is O(n) because we iterate through the string once.

The space complexity is O(n) because we create a new string with the same number of characters as the original string. */
