function doubleNumbers(numbers) {
  const doubled = numbers.map((item) => {
    return item * 2;
  });

  return doubled;
}

console.log(doubleNumbers([1, 2, 3, 4]));

/* The first method that comes to mind is `map()` because it applies a function to every element in an array and returns a new array with the transformed values.

In this case, I use `map()` to iterate through every number and multiply it by 2.

The original array is not modified because `map()` returns a new array.

Finally, I return the new array.

The time complexity is O(n) because `map()` processes every element in the array once.

The space complexity is O(n) because `map()` creates a new array with the same number of elements as the input array. */
