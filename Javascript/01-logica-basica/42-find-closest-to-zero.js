function findClosestToZero(numbers) {
  let closest = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (Math.abs(numbers[i]) < Math.abs(closest)) {
      closest = numbers[i];
    }
  }

  return closest;
}
console.log(findClosestToZero([4, -2, 7, 1, -8, -3]));
//[4, -2, 7, 1, -8, -3]
