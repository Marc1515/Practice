function getEvenNumbers(array) {
  let evenNumbers = [];

  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
      evenNumbers.push(array[i]);
    }
  }
  return evenNumbers;
}

console.log(getEvenNumbers([1, 2, 3, 4, 5, 6]));

/* First, I create an empty array to store the even numbers.

Then I iterate through the input array using a `for` loop.

On each iteration, I check whether the current number is divisible by 2. If it is, I push the current value into the `evenNumbers` array.

Finally, I return the new array.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(n) because, in the worst case, the new array may store all the values from the input array. */
