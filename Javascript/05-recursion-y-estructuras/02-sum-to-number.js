/*
Exercise 2 — Sum to Number

Create a function called sumToNumber that receives a positive integer.

The function must return the sum of all numbers from the given number
down to 1.

You must solve the exercise using recursion.

Requirements:
- Do not use for, while or do...while loops.
- Do not use reduce().
- The input will always be a positive integer greater than or equal to 1.
- Use a base case to stop the recursion.

Examples:

sumToNumber(5)

5 + 4 + 3 + 2 + 1 = 15

sumToNumber(3)

3 + 2 + 1 = 6
*/

function sumToNumber(number) {
  if (number === 0) {
    return number;
  }

  return number + sumToNumber(number - 1);
}

console.log(sumToNumber(5));
console.log(sumToNumber(3));
console.log(sumToNumber(1));

/*
  Expected output:
  
  15
  6
  1
  */

/*
Explanation:

The function uses recursion to calculate the sum of all numbers
from the given number down to 1.

The base case happens when number is 0. In that case, the function
returns 0 and stops making recursive calls.

For every other value, the function returns the current number plus
the result of calling sumToNumber with number - 1.

For example:

sumToNumber(3)
= 3 + sumToNumber(2)
= 3 + 2 + sumToNumber(1)
= 3 + 2 + 1 + sumToNumber(0)
= 3 + 2 + 1 + 0
= 6

Time Complexity: O(n)

The function makes one recursive call for each number from n down
to 0, so the number of operations grows linearly with n.

Space Complexity: O(n)

Each recursive call is stored in the call stack until the base case
is reached, so there can be n active function calls at the same time.
*/
