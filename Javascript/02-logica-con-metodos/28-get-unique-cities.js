function getUniqueCities(users) {
  const cities = [...new Set(users.map(({ city }) => city))];

  return cities;
}

console.log(
  getUniqueCities([
    { name: "Ana", city: "Madrid" },
    { name: "Marc", city: "Dublin" },
    { name: "John", city: "Madrid" },
    { name: "Lucy", city: "London" },
  ]),
);

/* I first use `map()` to transform the array of user objects into an array containing only their cities.

Then I create a `Set` from that array because a `Set` only stores unique values.

Finally, I convert the `Set` back into an array using the spread operator.

The time complexity is O(n) because `map()` processes all users once and creating the `Set` also processes the values once. O(n + n) simplifies to O(n).

The space complexity is O(n) because both the intermediate array and the `Set` can grow with the number of users. */
