function findSmallestDifference(numbers) {
  let smallest = Math.abs(numbers[1] - numbers[0]);
  let difference;

  for (let i = 2; i < numbers.length; i++) {
    difference = Math.abs(numbers[i] - numbers[i - 1]);

    if (difference < smallest) {
      smallest = difference;
    }
  }
  return smallest;
}

console.log(findSmallestDifference([8, 3, 10, 6]));
