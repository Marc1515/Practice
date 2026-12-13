/*
Exercise 1 — Same Frequency

Create a function called sameFrequency that receives two arrays of numbers.

The function must return true if both arrays contain exactly the same
numbers with exactly the same frequency, regardless of their order.

Otherwise, return false.

Examples:

[1, 2, 2, 3] and [2, 3, 2, 1]
-> true

[1, 2, 2, 3] and [1, 2, 3, 3]
-> false

[1, 1, 2] and [1, 2]
-> false

Rules:
- Do not use sort().
- Try to solve it without nested loops.
*/

function sameFrequency(numbers1, numbers2) {
  if (numbers1.length !== numbers2.length) {
    return false;
  }

  const frequencies = {};

  for (let i = 0; i < numbers1.length; i++) {
    if (frequencies[numbers1[i]] === undefined) {
      frequencies[numbers1[i]] = 1;
    } else {
      frequencies[numbers1[i]]++;
    }
  }

  for (let i = 0; i < numbers2.length; i++) {
    if (!frequencies[numbers2[i]]) {
      return false;
    }

    frequencies[numbers2[i]]--;
  }

  return frequencies;
}

console.log(sameFrequency([1, 2, 2, 3], [2, 3, 2, 1]));
console.log(sameFrequency([1, 2, 2, 3], [1, 2, 3, 3]));
console.log(sameFrequency([1, 1, 2], [1, 2]));
console.log(sameFrequency([], []));

/*
Expected output:

true
false
false
true
*/
