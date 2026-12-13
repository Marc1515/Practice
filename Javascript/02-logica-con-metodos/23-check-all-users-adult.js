function allUsersAreAdults(users) {
  return users.every(({ age }) => age >= 18);
}

console.log(
  allUsersAreAdults([
    { name: "Marc", age: 34 },
    { name: "John", age: 21 },
  ]),
);

/* I use the `every()` method because I want to check whether all users satisfy the same condition.

For each user, I check if their age is 18 or older.

If every user satisfies the condition, `every()` returns `true`.

If at least one user does not satisfy it, `every()` returns `false` immediately.

The time complexity is O(n) in the worst case because it may need to check every user.

The space complexity is O(1) because it does not create a new array. */
