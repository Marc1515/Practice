function findMostFrequent(values) {
  let frequency = {};
  let mostfrequent = 0;
  let theKey = null;

  for (let i = 0; i < values.length; i++) {
    if (frequency[values[i]] === undefined) {
      frequency[values[i]] = 1;
    } else {
      frequency[values[i]] += 1;
    }
  }

  for (const key in frequency) {
    if (frequency[key] > mostfrequent) {
      mostfrequent = frequency[key];
      theKey = key;
    }
  }

  return theKey;
}

console.log(findMostFrequent([1, 2, 2, 3, 2, 4]));

/* First, I create three variables: an empty object to store the frequency of each value, a numeric variable to keep track of the highest frequency found so far, and another variable to store the key with that frequency.

Then I iterate through the input array.

On each iteration, I check whether the current value already exists in the `frequency` object.

If it is `undefined`, it means this is the first time the value appears, so I add it as a key with a value of 1.

Otherwise, I increase its current frequency by 1.

After that, I iterate through the `frequency` object.

On each iteration, I check whether the frequency of the current key is greater than the highest frequency stored so far.

If it is, I update `mostFrequent` with the current frequency and store the current key in `theKey`.

Finally, I return `theKey`.

The time complexity is O(n) because we perform two sequential iterations. The first one processes the input array, and the second one processes the frequency object.

The space complexity is O(n) in the worst case because the frequency object may contain one key for every different value in the input array. */
