function removeElement(nums: number[], val: number): number {
  let left = 0;

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] !== val) {
      nums[left] = nums[right];
      left++;
    }
  }

  return left;
}

const nums1 = [3, 2, 2, 3];
console.log(removeElement(nums1, 3)); // 2
console.log(nums1); // [2, 2, _, _]

const nums2 = [0, 1, 2, 2, 3, 0, 4, 2];
console.log(removeElement(nums2, 2)); // 5
console.log(nums2); // [0, 1, 3, 0, 4, _, _, _]

const nums3 = [1, 1, 1];
console.log(removeElement(nums3, 1)); // 0

const nums4 = [1, 2, 3];
console.log(removeElement(nums4, 4)); // 3

const nums5: number[] = [];
console.log(removeElement(nums5, 1)); // 0

export {};
