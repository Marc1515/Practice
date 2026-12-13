function capitalizeUserNames(users) {
  return users.map((user) => ({
    ...user,
    name: user.name[0].toUpperCase() + user.name.slice(1),
  }));
}

console.log(
  capitalizeUserNames([
    { name: "marc", age: 34 },
    { name: "ana", age: 17 },
    { name: "john", age: 21 },
  ]),
);

// [
//   { name: "Marc", age: 34 },
//   { name: "Ana", age: 17 },
//   { name: "John", age: 21 }
// ]
