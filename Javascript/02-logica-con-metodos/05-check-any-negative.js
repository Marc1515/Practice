function hasNegativeNumber(numbers) {
  return numbers.some((x) => x < 0);
}

console.log(hasNegativeNumber([1, 2, -3, 4]));

/* I used the `some()` method because it checks whether at least one element in the array satisfies the given condition.

In this case, the condition checks whether the current number is less than 0.

If `some()` finds a negative number, it immediately returns `true`.

If no element satisfies the condition, it returns `false`.

The time complexity is O(n) in the worst case because `some()` may need to check every element in the array.

The space complexity is O(1) because it does not create any additional data structure whose size depends on the input. */
