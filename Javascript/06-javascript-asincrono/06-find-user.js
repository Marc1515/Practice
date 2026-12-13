/*
Exercise 06 - findUser

Create a function called findUser that receives:

- an array of user objects
- a user id
- a success callback
- an error callback

The function must wait 1 second using setTimeout.

After 1 second:

1. Search for the user whose id matches the received id.

2. If the user exists:
   - execute the success callback
   - pass the complete user object to it

3. If the user does not exist:
   - execute the error callback
   - pass the message: "User not found"

The findUser function must NOT print anything itself.
The callbacks will be responsible for printing the result.

Do not modify the original array.
*/

function findUser(users, id, onSuccess, onError) {
  setTimeout(() => {
    for (let i = 0; i < users.length; i++) {
      if (id === users[i].id) {
        return onSuccess(users[i]);
      }
    }
    return onError("User not found");
  }, 1000);
}

function showUser(user) {
  console.log("USER FOUND:", user);
}

function showError(message) {
  console.log("ERROR:", message);
}

const users = [
  { id: 1, name: "Marc", age: 20 },
  { id: 2, name: "Anna", age: 17 },
  { id: 3, name: "David", age: 25 },
];

console.log("Searching user...");

findUser(users, 2, showUser, showError);

console.log("Waiting...");

/*
  Expected result:
  
  Searching user...
  Waiting...
  
  After approximately 1 second:
  
  USER FOUND: { id: 2, name: "Anna", age: 17 }
  
  
  If you test:
  
  findUser(users, 10, showUser, showError);
  
  Expected result after approximately 1 second:
  
  ERROR: User not found
  */

/*
Explanation:

The findUser function receives:

- an array of users
- an id to search for
- a success callback
- an error callback

setTimeout delays the search for approximately 1 second.

Inside setTimeout, a for loop iterates through the users array.

For each user, the function compares:

id === users[i].id

If a matching user is found, the success callback is executed:

onSuccess(users[i]);

The return statement immediately stops the function, so the loop does
not continue and the error callback is not executed.

If the loop finishes without finding any matching user, the error
callback is executed:

onError("User not found");

This pattern allows the asynchronous function to handle two possible
results:

- success -> a user was found
- error -> no user was found

The original users array is not modified.

Time Complexity: O(n)
In the worst case, the function must check all n users.

In the best case, if the first user matches, it finishes immediately,
but Big O considers the worst case, so it is O(n).

Space Complexity: O(1)
The function does not create a new array or data structure that grows
with the input size.
Only a constant amount of additional memory is used.
*/
