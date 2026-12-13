function hasUserFromCity(users, target) {
  return users.some(({ city }) => {
    return city === target;
  });
}

console.log(
  hasUserFromCity(
    [
      { name: "Ana", city: "Madrid" },
      { name: "Marc", city: "Dublin" },
      { name: "John", city: "London" },
    ],
    "Dublin",
  ),
);

/* I use the `some()` method because I want to check whether at least one user satisfies the condition.

For each user, I compare their `city` with the target city.

As soon as `some()` finds a match, it returns `true` and stops checking the remaining elements.

If no user matches, it returns `false`.

The time complexity is O(n) in the worst case because it may need to check every user.

The space complexity is O(1) because it does not create a new array. */
