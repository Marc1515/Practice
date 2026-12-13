function capitalizeWords(text) {
  let newText = "";
  let firstLetter = true;

  for (let i = 0; i < text.length; i++) {
    if (firstLetter) {
      newText += text[i].toUpperCase();
      firstLetter = false;
    } else {
      newText += text[i];
    }

    if (text[i] === " ") {
      firstLetter = true;
    }
  }

  return newText;
}

console.log(capitalizeWords("javascript is fun"));

/* First, I create two variables: one to store the modified string and another one to track when a letter should be capitalized.

I initialize the boolean variable as `true` because the first character of the first word should be uppercase.

Then I iterate through the string using a `for` loop.

On each iteration, I check whether `firstLetter` is `true`. If it is, I convert the current character to uppercase using `toUpperCase()`, add it to `newText`, and change `firstLetter` to `false`.

Otherwise, I simply add the current character without modifying it.

After that, I check whether the current character is a space. If it is, I set `firstLetter` back to `true` so that the first character of the next word will be capitalized.

Finally, I return the new string.

The time complexity is O(n) because we iterate through the string once.

The space complexity is O(n) because we create a new string whose size grows proportionally to the input string. */
