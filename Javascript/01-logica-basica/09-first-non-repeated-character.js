function firstNonRepeatedCharacter(text) {
  for (let i = 0; i < text.length; i++) {
    let count = 0;

    for (let j = 0; j < text.length; j++) {
      if (text[i] === text[j]) {
        count++;
      }
    }

    if (count === 1) {
      return text[i];
    }
  }

  return null;
}

console.log(firstNonRepeatedCharacter("swiss"));

/* First, I create a `for` loop to iterate through each character of the string.

Inside the loop, I create a variable called `count` initialized to 0 to keep track of how many times the current character appears.

Then I create a nested `for` loop to compare the current character with every character in the string. If both characters are equal, I increase `count` by 1.

After the nested loop finishes, if `count` is equal to 1, it means the current character appears only once, so I return it immediately.

If no non-repeated character is found, I return `null`.

The time complexity is O(n²) because, for each character, we iterate through the entire string again.

The space complexity is O(1) because we only use a fixed number of additional variables. */
