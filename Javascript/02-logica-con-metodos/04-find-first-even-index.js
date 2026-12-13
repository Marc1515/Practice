function findFirstEvenIndex(numbers) {
  return numbers.findIndex((x) => x % 2 === 0);
}

console.log(findFirstEvenIndex([1, 3, 7, 8, 10]));
