function getOldestUser(users) {
  return users.reduce((acc, user) => {
    if (acc.age > user.age) {
      return acc;
    }

    return user;
  });
}

console.log(
  getOldestUser([
    { name: "Marc", age: 34 },
    { name: "Ana", age: 17 },
    { name: "John", age: 41 },
  ]),
);

// { name: "John", age: 41 }
