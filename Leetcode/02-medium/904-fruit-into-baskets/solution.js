/**
 * @param {number[]} fruits
 * @return {number}
 */
var totalFruit = function (fruits) {
  const basket = new Map();

  let left = 0;
  let longest = 0;

  for (let right = 0; right < fruits.length; right++) {
    let frequencyToCheck = basket.get(fruits[right]) ?? 0;

    const newFrequency = frequencyToCheck + 1;
    basket.set(fruits[right], newFrequency);

    while (basket.size > 2) {
      let frequencyToReduce = basket.get(fruits[left]);

      const newReduce = frequencyToReduce - 1;

      if (newReduce === 0) {
        basket.delete(fruits[left]);
      } else {
        basket.set(fruits[left], newReduce);
      }

      left++;
    }

    const newLongest = right - left + 1;

    if (newLongest > longest) {
      longest = newLongest;
    }
  }

  return longest;
};

console.log(totalFruit([1, 2, 1])); // 3
console.log(totalFruit([0, 1, 2, 2])); // 3
console.log(totalFruit([1, 2, 3, 2, 2])); // 4
console.log(totalFruit([1, 1, 1, 1])); // 4
console.log(totalFruit([1])); // 1
console.log(totalFruit([1, 2, 3, 4, 5])); // 2
console.log(totalFruit([1, 2, 1, 2, 1, 2])); // 6
console.log(totalFruit([1, 2, 1, 3, 3, 3])); // 4
console.log(totalFruit([3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4])); // 5
