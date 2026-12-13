function reverseArray(list) {
  let reversed = [];
  for (let i = list.length - 1; i >= 0; i--) {
    reversed.push(list[i]);
  }
  return reversed;
}

console.log(reverseArray([1, 2, 3, 4]));

/* First, I create an empty array to store the reversed values.

Then I create a `for` loop starting from the last index of the input array. I initialize `i` with `list.length - 1` because array indexes start at 0.

On each iteration, I push the current value into the new array and decrease `i` by 1 to move backwards through the input array.

Finally, I return the reversed array.

The time complexity is O(n) because we iterate through the array once.

The space complexity is O(n) because we create a new array whose size grows proportionally to the input array. */
