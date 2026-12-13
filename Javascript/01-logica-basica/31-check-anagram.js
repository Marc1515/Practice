function isAnagram(first, second) {
  if (first.length !== second.length) {
    return false;
  }

  let firstCount = {};
  let secondCount = {};

  for (let i = 0; i < first.length; i++) {
    if (firstCount[first[i]] === undefined) {
      firstCount[first[i]] = 1;
    } else {
      firstCount[first[i]] += 1;
    }
  }

  for (let i = 0; i < second.length; i++) {
    if (secondCount[second[i]] === undefined) {
      secondCount[second[i]] = 1;
    } else {
      secondCount[second[i]] += 1;
    }
  }

  for (const key in firstCount) {
    if (firstCount[key] !== secondCount[key]) {
      return false;
    }
  }
  return true;
}

console.log(isAnagram("listen", "silent"));

/* First, I check whether both strings have the same length. If they do not, they cannot be anagrams, so I return `false` immediately.

Then I create two empty objects to store the frequency of each character.

I iterate through the first string. On each iteration, I check whether the current character exists in `firstCount`. If its value is `undefined`, it means this is the first time the character appears, so I add it as a key with a value of 1. Otherwise, I increase its current value by 1.

Then I do the same with the second string and store its character frequencies in `secondCount`.

After that, I iterate through the keys of `firstCount` and compare the frequency of each character with the corresponding frequency in `secondCount`.

If any frequency is different, the strings are not anagrams, so I return `false`.

If all the character frequencies match, I return `true`.

The time complexity is O(n) because we perform a constant number of sequential iterations over the input.

The space complexity is O(1) under the assumption that the strings contain only lowercase English letters, because the frequency objects can contain at most 26 keys. */
