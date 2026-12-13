function groupUsersByCity(users) {
  return users.reduce((acc, user) => {
    if (acc[user.city] === undefined) {
      acc[user.city] = [user];
    } else {
      acc[user.city].push(user);
    }

    return acc;
  }, {});
}

console.log(
  groupUsersByCity([
    { name: "Ana", city: "Madrid" },
    { name: "Marc", city: "Dublin" },
    { name: "John", city: "Madrid" },
  ]),
);

/* I use the `reduce()` method because I want to transform the array of users into a single object grouped by city.

The accumulator starts as an empty object `{}`.

For each user, I use `user.city` as a key in the accumulator.

If that city does not exist yet, I create a new array containing the current user.

If the city already exists, I add the current user to that array using `push()`.

At the end, `reduce()` returns an object where each city contains all the users from that city.

The time complexity is O(n) because every user is processed once.

The space complexity is O(n) because the resulting object stores all the users. */
