/*
Exercise 1 — Countdown

Create a function called countdown that receives a positive integer.

The function must print every number from the given number down to 1.

You must solve the exercise using recursion.

Requirements:
- Do not use for, while or do...while loops.
- The input will always be a positive integer greater than or equal to 1.
- Stop the recursion after printing 1.

Examples:

countdown(5)

5
4
3
2
1

countdown(3)

3
2
1
*/

function countdown(number) {
  if (number === 0) {
    return;
  }

  console.log(number);

  countdown(number - 1);
}

countdown(5);
countdown(3);

/*
  Expected output:
  
  5
  4
  3
  2
  1
  3
  2
  1
  */

/*
Explanation:

The function uses recursion to print the numbers from the given
number down to 1.

First, it checks the base case. If number is 0, the function stops
and returns.

Otherwise, it prints the current number and calls itself again with
number - 1.

Each recursive call gets closer to the base case:

5 → 4 → 3 → 2 → 1 → 0

Time Complexity: O(n)

The function is called once for each number from n down to 0,
so the number of operations grows linearly with n.

Space Complexity: O(n)

Each recursive call is stored in the call stack until the base case
is reached, so there can be n active function calls.
*/
