function countLetterCase(text) {
  let total = { uppercase: 0, lowercase: 0 };

  for (let i = 0; i < text.length; i++) {
    if (text[i] === text[i].toLowerCase()) {
      total["lowercase"]++;
    } else {
      total["uppercase"]++;
    }
  }

  return total;
}

console.log(countLetterCase("HelloWorld"));

/* First, I create an object with the two required keys, both initialized to 0.

Then I create a `for` loop to iterate through the string once.

On each iteration, I check whether the current character is equal to its lowercase version.

If it is, the character is lowercase, so I increase the `lowercase` counter by 1.

Otherwise, the character is uppercase, so I increase the `uppercase` counter by 1.

Finally, I return the result object.

The time complexity is O(n) because we iterate through the string once.

The space complexity is O(1) because the object always contains the same two keys, regardless of the size of the input string. */
