/**
 Do not return anything, modify s in-place instead.
 */
function reverseString(s: string[]): void {
  let right = s.length - 1;

  for (let left = 0; left < right; left++) {
    const rightChar = s[right];
    const leftChar = s[left];

    s[left] = rightChar;
    s[right] = leftChar;

    right--;
  }
}

const s1 = ["h", "e", "l", "l", "o"];
reverseString(s1);
console.log(s1); // ["o", "l", "l", "e", "h"]

const s2 = ["H", "a", "n", "n", "a", "h"];
reverseString(s2);
console.log(s2); // ["h", "a", "n", "n", "a", "H"]

const s3 = ["a"];
reverseString(s3);
console.log(s3); // ["a"]

const s4 = ["a", "b"];
reverseString(s4);
console.log(s4); // ["b", "a"]

const s5 = ["a", "b", "c", "d"];
reverseString(s5);
console.log(s5); // ["d", "c", "b", "a"]

export {};

/**
 * Explanation:
 * This solution reverses an array of characters in-place
 * using the Two Pointers technique.
 *
 * The left pointer starts at the beginning of the array,
 * while the right pointer starts at the end.
 *
 * Temporary variables are used to preserve both
 * characters before swapping their positions.
 *
 * After each swap, both pointers move towards the center.
 *
 * The loop terminates when the pointers meet or cross.
 *
 * The void return type indicates that the original
 * array is modified without returning a value.
 *
 * Time Complexity: O(n)
 * The loop performs approximately n / 2 iterations,
 * with constant-time operations in each iteration.
 *
 * Space Complexity: O(1)
 * Only a fixed number of pointers and temporary
 * variables are used, without allocating extra arrays.
 */
