/*
Exercise 4 — Sum Zero

Create a function called sumZero that receives a sorted array
of integers.

The function must find two numbers whose sum is exactly 0.

If such a pair exists, return an array containing both numbers.

If no pair exists, return null.

Important:
- The input array is always sorted from lowest to highest.
- Do not use nested loops.
- Try to solve it with O(n) time complexity.

Examples:

[-4, -3, -2, -1, 0, 1, 2, 5]
-> [-2, 2]

[-5, -3, -2, 1, 4, 8]
-> null

[-3, -2, -1, 0, 1, 2, 3]
-> [-3, 3]
*/

function sumZero(numbers) {
  let left = 0;
  let right = numbers.length - 1;
  let result = [];

  while (left < right) {
    const sum = numbers[left] + numbers[right];

    if (sum > 0) {
      right--;
    } else if (sum === 0) {
      result.push(numbers[left], numbers[right]);
      return result;
    } else {
      left++;
    }
  }

  return null;
}

console.log(sumZero([-4, -3, -2, -1, 0, 1, 2, 5]));
console.log(sumZero([-5, -3, -2, 1, 4, 8]));
console.log(sumZero([-3, -2, -1, 0, 1, 2, 3]));
console.log(sumZero([-2, 0, 1, 3]));
console.log(sumZero([]));

/*
Expected output:

[-2, 2]
null
[-3, 3]
null
null
*/
