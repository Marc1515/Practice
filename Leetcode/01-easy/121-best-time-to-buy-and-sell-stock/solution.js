/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let maxProfit = 0;
  let minimumPrice = prices[0];

  for (let i = 1; i < prices.length; i++) {
    const profit = prices[i] - minimumPrice;

    if (profit > maxProfit) {
      maxProfit = profit;
    }

    if (prices[i] < minimumPrice) {
      minimumPrice = prices[i];
    }
  }

  return maxProfit;
};

console.log(maxProfit([6, 2, 4, 1, 7, 3]));
// Expected: 6

/**
 * Explanation:
 * This solution uses the Running Minimum pattern to find
 * the maximum profit from a single stock transaction.
 *
 * It initializes the minimum buying price with the first
 * element and the maximum profit with zero.
 *
 * During each iteration, it calculates the potential profit
 * by subtracting the minimum buying price from the current
 * selling price.
 *
 * It updates the maximum profit whenever a higher profit
 * is found and updates the minimum price whenever a lower
 * price is encountered.
 *
 * Calculating the profit before updating the minimum price
 * ensures that the buying day always precedes the selling day.
 *
 * Finally, it returns the maximum profit found.
 *
 * Time Complexity: O(n)
 * The array is traversed once, performing constant-time
 * operations during each iteration.
 *
 * Space Complexity: O(1)
 * Only a constant number of variables are used, regardless
 * of the input array size.
 */
