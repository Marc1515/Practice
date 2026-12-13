function longestEqualStreak(numbers) {
  let counter = 1;
  let longest = 1;
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] === numbers[i - 1]) {
      counter++;
    } else {
      counter = 1;
    }

    if (counter > longest) {
      longest = counter;
    }
  }

  return longest;
}

console.log(longestEqualStreak([5, 5, 5, 5]));
