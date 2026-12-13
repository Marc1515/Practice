function moveZeros(numbers) {
  let newArray = [];
  let zeros = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 0) {
      zeros++;
    } else {
      newArray.push(numbers[i]);
    }
  }

  for (let i = 0; i < zeros; i++) {
    newArray.push(0);
  }

  return newArray;
}

console.log(moveZeros([0, 0, 5]));
// [1, 3, 12, 0, 0]

/* First, I create two variables: an empty array to store the result and a counter to keep track of how many zeros are found.

Then I iterate through the input array using a `for` loop.

On each iteration, I check whether the current number is equal to 0. If it is, I increase the `zeros` counter by 1.

Otherwise, I push the current number into `newArray`.

After the first loop finishes, I create a second loop that runs `zeros` times. On each iteration, I push a 0 into `newArray`.

Finally, I return the new array.

The time complexity is O(n) because the total number of iterations grows linearly with the size of the input array.

The space complexity is O(n) because we create a new array whose size depends on the size of the input array. */
