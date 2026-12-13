function findLongestWord(words) {
  let largest = 0;
  let result = "";

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > largest) {
      largest = words[i].length;
      result = words[i];
    }
  }
  return result;
}

console.log(findLongestWord(["cat", "elephant", "dog", "giraffe"]));

/* First, I create two variables: one to store the length of the longest word found so far and another one to store the longest word.

Then I create a `for` loop to iterate through the array once.

On each iteration, I check whether the length of the current word is greater than the value stored in `largest`.

If it is, I update `largest` with the length of the current word and store the current word in `result`.

Finally, I return `result`.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(1) because we only use a fixed number of additional variables. */
