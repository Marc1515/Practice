function maxProfit(prices: number[]): number {
  let minimumPrice = prices[0];
  let maxProfit = 0;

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
}

console.log(maxProfit([6, 2, 4, 1, 7, 3]));
export {};

/**
 * Explanation:
 * This solution uses the Running Minimum pattern to find
 * the maximum profit from a single stock transaction.
 *
 * It initializes the minimum price with the first element
 * and the maximum profit with zero.
 *
 * During each iteration, it calculates the potential profit
 * by subtracting the minimum price from the current price.
 *
 * If the current profit exceeds the maximum profit,
 * it updates the maximum profit.
 *
 * If the current price is lower than the minimum price,
 * it updates the minimum price for future transactions.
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
