function includesValue(values, target) {
  return values.includes(target);
}

console.log(includesValue([1, 2, 3, 4], 3));

/* I used the `includes()` method because it checks whether an array contains a specific value.

In this case, I pass the target value directly to `includes()`.

If the value exists in the array, the method returns `true`.

If the value does not exist, it returns `false`.

The time complexity is O(n) in the worst case because `includes()` may need to check every element in the array.

The space complexity is O(1) because it does not create any additional data structure whose size depends on the input. */
