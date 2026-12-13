function getShortestWord(text) {
  return text.split(" ").reduce((acc, word) => {
    if (word.length < acc.length) {
      return word;
    }
    return acc;
  });
}

console.log(getShortestWord("JavaScript is really fun"));

/* I first use `split(" ")` to convert the sentence into an array of words.

Then I use `reduce()` to keep track of the shortest word found so far.

Because I do not provide an initial value, the first word becomes the initial accumulator.

For each remaining word, I compare `word.length` with `acc.length`.

If the current word is shorter, I return it so it becomes the new accumulator. Otherwise, I keep the current accumulator.

The time complexity is O(n), where n is the total number of characters processed.

The space complexity is O(n) because `split()` creates a new array of words. */
