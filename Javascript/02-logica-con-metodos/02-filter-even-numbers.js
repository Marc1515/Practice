function filterEvenNumbers(numbers) {
  const evenNumbers = numbers.filter((x) => {
    return x % 2 === 0;
  });

  return evenNumbers;
}

console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));

/* I used the `filter()` method because it returns a new array containing only the elements that satisfy the given condition.

In this case, the condition checks whether the current number is divisible by 2.

If `x % 2 === 0` returns `true`, the number is included in the new array. Otherwise, it is excluded.

Finally, I return the filtered array.

The time complexity is O(n) because `filter()` checks every element in the input array once.

The space complexity is O(n) in the worst case because the new array may contain every element from the input array. */
