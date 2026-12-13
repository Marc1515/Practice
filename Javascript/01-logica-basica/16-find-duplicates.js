function findDuplicates(values) {
  let duplicates = [];

  for (let i = 0; i < values.length; i++) {
    let count = 0;

    for (let j = 0; j < i; j++) {
      if (values[i] === values[j]) {
        count++;
      }
    }

    if (count === 1) {
      duplicates.push(values[i]);
    }
  }

  return duplicates;
}

console.log(findDuplicates([1, 2, 2, 2, 3]));
