function countDirectionChanges(numbers) {
  let count = 0;
  let direction;
  if (numbers[1] > numbers[0]) {
    direction = "up";
  } else {
    direction = "down";
  }

  for (let i = 2; i < numbers.length; i++) {
    if (numbers[i] < numbers[i - 1] && direction == "up") {
      count++;
      direction = "down";
    }

    if (numbers[i] > numbers[i - 1] && direction == "down") {
      count++;
      direction = "up";
    }
  }
  return count;
}

console.log(countDirectionChanges([1, 3, 2, 3, 4, 5, 6, 3]));
