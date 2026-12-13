function countWordFrequency(words) {
  let wordFrequency = {};

  for (let i = 0; i < words.length; i++) {
    if (wordFrequency[words[i]] === undefined) {
      wordFrequency[words[i]] = 1;
    } else {
      wordFrequency[words[i]] += 1;
    }
  }

  return wordFrequency;
}

console.log(
  countWordFrequency(["apple", "banana", "apple", "orange", "banana", "apple"]),
);
