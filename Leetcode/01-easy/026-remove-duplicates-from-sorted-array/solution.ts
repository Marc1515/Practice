function removeDuplicates(nums: number[]): number {
  let left = 0;

  for (let right = 1; right < nums.length; right++) {
    if (nums[left] !== nums[right]) {
      left++;
      nums[left] = nums[right];
    }
  }

  return left + 1;
}

const nums = [1, 1, 2, 2, 3, 4, 4];

console.log(removeDuplicates(nums)); // 4
console.log(nums); // [1, 2, 3, 4, _, _, _]

export {};
