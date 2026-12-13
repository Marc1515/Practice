function findFirstNegative(numbers) {
  return numbers.find((x) => x < 0);
}

console.log(findFirstNegative([4, 7, -3, 2, -8]));

/* For this exercise, the best method is `find()` because it iterates through the array and returns the first element that satisfies the given condition.

In this case, the condition checks whether the current number is less than 0.

As soon as `find()` encounters the first negative number, it returns it and stops searching.

If no element satisfies the condition, `find()` returns `undefined`.

The time complexity is O(n) in the worst case because `find()` may need to check every element in the array.

The space complexity is O(1) because it does not create a new array or any data structure whose size depends on the input. */
