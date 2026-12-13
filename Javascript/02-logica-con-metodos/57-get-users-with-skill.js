function getUsersWithSkill(users, target) {
  return users.filter((user) => user.skills.includes(target));
}

console.log(
  getUsersWithSkill(
    [
      { name: "Marc", skills: ["JavaScript", "React"] },
      { name: "Ana", skills: ["Python", "SQL"] },
      { name: "John", skills: ["React", "Node.js"] },
    ],
    "React",
  ),
);

/* I use `filter()` because I want to keep only the users that satisfy a condition.

For each user, I use `includes()` on their `skills` array to check whether it contains the target skill.

If `includes()` returns `true`, that user is kept in the new array.

The time complexity is O(n · m), where `n` is the number of users and `m` is the average number of skills per user.

The space complexity is O(n) in the worst case because `filter()` can return a new array containing all users. */
