function calculateAverage(numbers) {
  let total = 0;
  let avarage = 0;

  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }

  avarage = total / numbers.length;

  return avarage;
}

console.log(calculateAverage([2, 4, 6, 8]));
