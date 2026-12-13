function findBalanceIndex(numbers) {
  let total = 0;
  let leftSum = 0;
  let rightSum = 0;

  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }

  for (let i = 0; i < numbers.length; i++) {
    rightSum = total - leftSum - numbers[i];

    if (rightSum === leftSum) {
      return i;
    }

    leftSum += numbers[i];
  }

  return -1;
}

console.log(findBalanceIndex([1, 7, 3, 6, 5, 6]));
