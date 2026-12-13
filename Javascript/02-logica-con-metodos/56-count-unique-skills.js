function countUniqueSkills(users) {
  const skills = users.flatMap((user) => user.skills);

  return new Set(skills).size;
}

console.log(
  countUniqueSkills([
    { name: "Marc", skills: ["JavaScript", "React"] },
    { name: "Ana", skills: ["Python", "React"] },
    { name: "John", skills: ["JavaScript", "SQL"] },
  ]),
);

/* I use `flatMap()` to transform each user into their `skills` array and flatten all those arrays into a single array.

Then I create a `Set` because a `Set` only stores unique values.

Finally, I use the `size` property of the `Set` to get the number of unique skills.

The time complexity is O(n + k), where `n` is the number of users and `k` is the total number of skills.

The space complexity is O(k) because a new array and a Set are created to store the skills. */
