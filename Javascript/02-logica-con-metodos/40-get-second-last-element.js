function getSecondLastElement(list) {
  return list.at(-2);
}

console.log(getSecondLastElement([10, 20, 30, 40]));

/* I use the `at()` method because it allows me to access an array element by its position.

Unlike bracket notation, `at()` supports negative indexes.

`at(-1)` returns the last element, so `at(-2)` returns the second-to-last element.

The time complexity is O(1) because accessing an array element by index takes constant time.

The space complexity is O(1) because no new data structure is created. */
