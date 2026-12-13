function countCharacterFrequency(text) {
  let letters = {};

  for (let i = 0; i < text.length; i++) {
    if (letters[text[i]] === undefined) {
      letters[text[i]] = 1;
    } else {
      letters[text[i]] += 1;
    }
  }

  return letters;
}

console.log(countCharacterFrequency("banana"));

/* First, I create an empty object to store the frequency of each character.

Then I create a `for` loop to iterate through the string.

On each iteration, I check whether the current character is `undefined` in the object.

If it is, it means that this is the first time the character appears, so I add it as a key with a value of 1.

Otherwise, the character already exists in the object, so I increase its current value by 1.

Finally, I return the object.

The time complexity is O(n) because we iterate through the string once.

The space complexity is O(n) in the worst case because the object may contain one different key for every character in the input string. */
