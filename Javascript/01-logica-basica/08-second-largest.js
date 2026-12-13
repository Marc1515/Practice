function findSecondLargest(numbers) {
  let largest = null; // 10
  let secondLargest = null; // 8

  for (let i = 0; i < numbers.length; i++) {
    if (largest === null || numbers[i] > largest) {
      secondLargest = largest;
      largest = numbers[i];
    } else if (
      numbers[i] !== largest &&
      (secondLargest === null || numbers[i] > secondLargest)
    ) {
      secondLargest = numbers[i];
    }
  }

  return secondLargest;
}

console.log(findSecondLargest([10, 10, 8, 5]));

/* First, I create two variables initialized with `null` to store the largest and the second largest values.

Then I iterate through the array once.

On each iteration, I first check whether `largest` is `null` or the current value is greater than `largest`. If it is, I move the previous largest value to `secondLargest` and store the current value in `largest`.

Otherwise, I check whether the current value is different from `largest` and greater than `secondLargest`. If it is, I store it in `secondLargest`.

Finally, I return `secondLargest`.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(1) because we only use two additional variables, regardless of the size of the input array. */
