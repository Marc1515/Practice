function allPositive(numbers) {
  return numbers.every((x) => x > 0);
}

console.log(allPositive([1, 2, 3, 4]));

/* I used the `every()` method because it checks whether all elements in the array satisfy the given condition.

In this case, the condition checks whether the current number is greater than 0.

If every number satisfies the condition, `every()` returns `true`.

If it finds at least one number that does not satisfy the condition, it returns `false`.

The time complexity is O(n) in the worst case because `every()` may need to check every element in the array.

The space complexity is O(1) because it does not create any additional data structure whose size depends on the input. */
