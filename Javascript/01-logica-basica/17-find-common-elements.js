function findCommonElements(first, second) {
  let common = [];

  for (let i = 0; i < first.length; i++) {
    for (let j = 0; j < second.length; j++) {
      if (first[i] === second[j]) {
        common.push(first[i]);
      }
    }
  }
  return common;
}

console.log(findCommonElements([1, 2, 3, 4], [3, 4, 5, 6]));
