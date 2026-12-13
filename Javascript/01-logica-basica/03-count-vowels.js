function countVowels(text) {
  let result = 0;

  for (let i = 0; i < text.length; i++) {
    if (
      text[i] === "a" ||
      text[i] === "e" ||
      text[i] === "i" ||
      text[i] === "o" ||
      text[i] === "u"
    ) {
      result = result + 1;
    }
  }

  return result;
}

console.log(countVowels("Javascript"));

/* First, I create a new variable to store the result.

Then I create a `for` loop and initialize `i` with 0. The loop continues while `i` is less than the length of the string.

On each iteration, I check whether the current character is equal to `a`, `e`, `i`, `o`, or `u` using OR conditions.

If the current character is a vowel, I increase the `result` variable by 1.

Finally, I return the result.

The time complexity is O(n) because we iterate through the string once.

The space complexity is O(1) because we only create a numeric variable to store the count. */
