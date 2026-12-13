function getAllSkills(users) {
  return users.flatMap(({ skills }) => skills);
}

console.log(
  getAllSkills([
    { name: "Marc", skills: ["JavaScript", "React"] },
    { name: "Ana", skills: ["Python", "SQL"] },
    { name: "John", skills: ["Java"] },
  ]),
);

/* I use the `flatMap()` method because I want to transform each user into their `skills` array and then flatten the result by one level.

For each user, I return their `skills`.

`flatMap()` combines those arrays into a single flat array.

It is essentially equivalent to using `map()` followed by `flat(1)`.

The time complexity is O(n + k), where `n` is the number of users and `k` is the total number of skills.

The space complexity is O(k) because a new array is created containing all the skills. */
