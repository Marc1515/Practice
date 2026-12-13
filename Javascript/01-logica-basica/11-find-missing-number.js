function findMissingNumber(numbers) {
  let count = 0;
  for (let i = 0; i < numbers.length; i++) {
    count++;
    if (count !== numbers[i]) {
      return count;
    }
  }
  return count + 1;
}
console.log(findMissingNumber([2, 3, 4, 5]));

/* First, I create a `count` variable to keep track of the number I expect to find.

Then I iterate through the array using a `for` loop. On each iteration, I increase `count` by 1 and compare it with the current value of the array.

If `count` is different from the current value, it means that `count` is the missing number, so I return it immediately.

If the loop finishes without finding a missing number, it means the missing number is the last one, so I return `count + 1`.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(1) because we only use one additional numeric variable. */
