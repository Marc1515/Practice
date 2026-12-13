function countCommonValues(firstList, secondList) {
  let firstObject = {};
  let secondObject = {};
  let total = 0;

  for (let i = 0; i < firstList.length; i++) {
    if (firstObject[firstList[i]] === undefined) {
      firstObject[firstList[i]] = 1;
    } else {
      firstObject[firstList[i]] += 1;
    }
  }

  for (let i = 0; i < secondList.length; i++) {
    if (secondObject[secondList[i]] === undefined) {
      secondObject[secondList[i]] = 1;
    } else {
      secondObject[secondList[i]] += 1;
    }
  }

  for (const key in firstObject) {
    if (secondObject[key] !== undefined) {
      total++;
    }
  }

  return total;
}

console.log(countCommonValues([1, 1, 2, 3], [1, 1, 3, 5]));
