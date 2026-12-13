function longestIncreasingStreak(numbers) {
  let currentStreak = 1;
  let longestStreak = 1;

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > numbers[i - 1]) {
      currentStreak++;
    } else {
      currentStreak = 1;
    }

    if (currentStreak > longestStreak) {
      longestStreak = currentStreak;
    }
  }

  return longestStreak;
}

console.log(longestIncreasingStreak([2, 4, 6, 8, 1]));
