/*
Exercise 5 — Count Unique Values

Create a function called countUniqueValues that receives a sorted array
of numbers.

The function must return how many unique values exist in the array.

The array can contain positive numbers, negative numbers and duplicates.

Important:
- The input array is always sorted from lowest to highest.
- Do not use Set.
- Do not create another array.
- Try to solve it using the Two Pointers pattern.
- Try to achieve O(n) time complexity.

Examples:

[1, 1, 1, 1, 2]
-> 2

[1, 2, 3, 3, 4, 4, 5, 6, 6]
-> 6

[-2, -1, -1, 0, 1]
-> 4

[]
-> 0
*/

function countUniqueValues(numbers) {
  let left = 0;
  let right = left + 1;
  let count = 1;

  if (numbers.length === 0) {
    return 0;
  }

  while (left < numbers.length - 1) {
    if (numbers[left] !== numbers[right]) {
      count++;
    }
    left++;
    right++;
  }

  return count;
}

console.log(countUniqueValues([1, 1, 1, 1, 2]));
console.log(countUniqueValues([1, 2, 3, 3, 4, 4, 5, 6, 6]));
console.log(countUniqueValues([-2, -1, -1, 0, 1]));
console.log(countUniqueValues([5]));
console.log(countUniqueValues([]));

/*
Expected output:

2
6
4
1
0
*/
