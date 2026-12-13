function getEvenSquaredNumbers(numbers) {
  return numbers.filter((x) => x % 2 === 0).map((x) => x * x);
}

console.log(getEvenSquaredNumbers([1, 2, 3, 4, 5, 6]));
