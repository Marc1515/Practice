/*
Exercise 3 — Same Squared Frequency

Create a function called sameSquaredFrequency that receives two arrays
of numbers.

The function must return true if every value in the second array
corresponds to the square of a value in the first array, with exactly
the same frequency.

The order of the values does not matter.

Rules:
- Do not use sort().
- Do not use nested loops.
- Try to solve it using the Frequency Counter pattern.

Examples:

[1, 2, 3] and [1, 4, 9]
-> true

[1, 2, 2, 3] and [1, 4, 4, 9]
-> true

[1, 2, 2, 3] and [1, 4, 9, 9]
-> false

[2, 3] and [4, 9, 16]
-> false
*/

function sameSquaredFrequency(numbers1, numbers2) {
  if (numbers1.length !== numbers2.length) {
    return false;
  }

  const frequency = {};

  for (let i = 0; i < numbers2.length; i++) {
    if (!frequency[numbers2[i]]) {
      frequency[numbers2[i]] = 1;
    } else {
      frequency[numbers2[i]]++;
    }
  }

  for (let i = 0; i < numbers1.length; i++) {
    const squaredNumber = numbers1[i] * numbers1[i];
    if (!frequency[squaredNumber]) {
      return false;
    }

    frequency[squaredNumber]--;
  }

  return true;
}

console.log(sameSquaredFrequency([1, 2, 3], [1, 4, 9]));
console.log(sameSquaredFrequency([1, 2, 2, 3], [1, 4, 4, 9]));
console.log(sameSquaredFrequency([1, 2, 2, 3], [1, 4, 9, 9]));
console.log(sameSquaredFrequency([2, 3], [4, 9, 16]));
console.log(sameSquaredFrequency([], []));

/*
Expected output:

true
true
false
false
true
*/
