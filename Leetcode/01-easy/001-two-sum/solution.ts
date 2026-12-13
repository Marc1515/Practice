function twoSum(nums: number[], target: number): number[] {
  const numbers = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const difference = target - nums[i];

    const checkValue = numbers.get(difference);

    if (checkValue !== undefined) {
      return [checkValue, i];
    }

    numbers.set(nums[i], i);
  }
  throw new Error("There are no matches");
}

console.log(twoSum([2, 7, 11, 15], 9));

export {};
