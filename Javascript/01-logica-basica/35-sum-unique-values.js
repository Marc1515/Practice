function sumUniqueValues(numbers) {
  let frequency = {};
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (frequency[numbers[i]] === undefined) {
      frequency[numbers[i]] = 1;
    } else {
      frequency[numbers[i]] += 1;
    }
  }

  for (const key in frequency) {
    if (frequency[key] === 1) {
      sum += parseInt(key);
    }
  }

  return sum;
}

console.log(sumUniqueValues([1, 2, 2, 3, 4, 4]));

/* First, I create two variables: an empty object to keep track of how many times each number appears, and a numeric variable initialized to 0 to store the sum of the unique values.

Then I iterate through the input array.

On each iteration, I check whether the current number already exists in the `frequency` object.

If its value is `undefined`, it means this is the first time the number appears, so I add it as a key with a value of 1.

Otherwise, I increase its current frequency by 1.

After that, I iterate through the `frequency` object.

On each iteration, I check whether the frequency of the current key is equal to 1. If it is, the number appears only once, so I add it to `sum`.

Because object keys are stored as strings, I convert the key back to a number using `Number()` before adding it.

Finally, I return `sum`.

The time complexity is O(n) because we perform two sequential iterations: one through the input array and another through the frequency object.

The space complexity is O(n) in the worst case because the frequency object may contain one key for every value in the input array. */
