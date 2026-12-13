function totalFruit(fruits: number[]): number {
  const basket = new Map<number, number>();

  let left = 0;
  let longest = 0;

  for (let right = 0; right < fruits.length; right++) {
    const frequencyToCheck = basket.get(fruits[right]) ?? 0;

    const newFrequency = frequencyToCheck + 1;
    basket.set(fruits[right], newFrequency);

    while (basket.size > 2) {
      const frequencyToReduce = basket.get(fruits[left])!;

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
}

console.log(totalFruit([1, 2, 1])); // 3
console.log(totalFruit([0, 1, 2, 2])); // 3
console.log(totalFruit([1, 2, 3, 2, 2])); // 4
console.log(totalFruit([1, 1, 1, 1])); // 4
console.log(totalFruit([1])); // 1
console.log(totalFruit([1, 2, 3, 4, 5])); // 2
console.log(totalFruit([1, 2, 1, 2, 1, 2])); // 6
console.log(totalFruit([1, 2, 1, 3, 3, 3])); // 4
console.log(totalFruit([3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4])); // 5

export {};

/**
 * Explanation:
 * This solution finds the longest contiguous
 * subarray containing at most two distinct fruit
 * types using a Variable-Size Sliding Window
 * and a frequency Map.
 *
 * The right pointer expands the window by adding
 * each fruit and updating its frequency.
 *
 * If the Map contains more than two distinct
 * fruit types, the window is reduced from the left.
 *
 * The frequency of the outgoing fruit is decreased.
 * If its frequency reaches zero, the corresponding
 * key is removed from the Map.
 *
 * The non-null assertion operator is used because
 * every fruit within the current window is guaranteed
 * to exist in the frequency Map.
 *
 * Once the window becomes valid, its length is
 * calculated using right - left + 1.
 *
 * The longest variable is updated whenever the
 * current window exceeds the previous maximum.
 *
 * Time Complexity: O(n)
 * Each element enters and leaves the window
 * at most once.
 * Both pointers only move forward, and Map
 * operations take O(1) expected time.
 *
 * Space Complexity: O(1)
 * The Map stores at most three distinct fruit
 * types at any given time, regardless of the
 * input size.
 */
