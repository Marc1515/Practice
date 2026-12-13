/*
Exercise 14 - findUserPromise

Create a function called findUserPromise that receives:

- an array of users
- a user id

The function must return a Promise.

Inside the Promise:

1. Wait 1 second using setTimeout.

2. Search for the user whose id matches the received id.

3. If the user exists:
   - resolve the Promise with the complete user object.

4. If the user does not exist:
   - reject the Promise with:
     "User not found"

Outside the function:

- Call findUserPromise(users, 2)
- Use .then() to print the found user.
- Use .catch() to print the error.

Do not use async/await yet.

Use:

- new Promise(...)
- resolve(...)
- reject(...)
- .then(...)
- .catch(...)
*/

function findUserPromise(users, userId) {
  const userPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      for (let i = 0; i < users.length; i++) {
        if (userId === users[i].id) {
          return resolve(users[i]);
        }
      }
      reject("User not found");
    }, 1000);
  });

  return userPromise;
}

const users = [
  { id: 1, name: "Marc", age: 20 },
  { id: 2, name: "Anna", age: 17 },
  { id: 3, name: "David", age: 25 },
];

console.log("Searching user...");

findUserPromise(users, 2)
  .then((user) => {
    console.log("USER FOUND:", user);
  })
  .catch((error) => {
    console.log("ERROR:", error);
  });

console.log("Waiting...");

/*
  Expected result:
  
  Searching user...
  Waiting...
  
  After approximately 1 second:
  
  USER FOUND: { id: 2, name: "Anna", age: 17 }
  
  
  If you test:
  
  findUserPromise(users, 10)
  
  Expected result:
  
  ERROR: User not found
  */

/*
Explanation:

The findUserPromise function receives an array of users and a userId.

It creates and returns a Promise.

Inside the Promise, setTimeout delays the search for approximately 1 second.

After the delay, a for loop iterates through the users array.

For each user, the function checks:

userId === users[i].id

If a matching user is found, the Promise is resolved with that user object:

resolve(users[i]);

The return statement stops the current function immediately, so the loop
does not continue after finding the user.

If the loop finishes without finding a matching user, the Promise is rejected:

reject("User not found");

The resolved value is handled with .then():

findUserPromise(...).then((user) => {
  ...
});

The rejected value is handled with .catch():

findUserPromise(...).catch((error) => {
  ...
});

Time Complexity: O(n)
In the worst case, the function must check all n users.

Space Complexity: O(1)
The function does not create any data structure that grows with the input size.
Only a constant amount of additional memory is used.
*/
