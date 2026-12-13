export {};

// Exercise 4 — Fetch User by ID

interface User {
  id: number;
  name: string;
  email: string;
}

const users: User[] = [
  { id: 1, name: "Marc", email: "marc@example.com" },
  { id: 2, name: "Alex", email: "alex@example.com" },
  { id: 3, name: "Sam", email: "sam@example.com" },
];

// TODO 1:
// Implement fetchUserById.
//
// Parameter: id: number
// Return type: Promise<User>
//
// Simulate a 1-second API request using setTimeout.
// Resolve with the user if found.
// Otherwise, reject with Error("User not found").

function fetchUserById(id: number): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find((user) => user.id === id);
      if (!user) {
        return reject(new Error("User not found"));
      }

      resolve(user);
    }, 1000);
  });
}

async function getUserInfo(id: number): Promise<string> {
  try {
    const response = await fetchUserById(id);

    return `Name: ${response.name}, Email: ${response.email}`;
  } catch (error) {
    if (error instanceof Error) {
      return `Error: ${error.message}`;
    }

    return "Error: Unknown error";
  }
}
// TODO 2:
// Implement getUserInfo.
//
// Parameter: id: number
// Return type: Promise<string>
//
// Use async/await and try/catch.
//
// Success:
// "Name: Marc, Email: marc@example.com"
//
// Error:
// "Error: User not found"
//
// Unknown error:
// "Error: Unknown error"

// TEST 1
getUserInfo(1).then(console.log);

// Expected output after approximately 1 second:
// Name: Marc, Email: marc@example.com

// TEST 2
getUserInfo(2).then(console.log);

// Expected output after approximately 1 second:
// Name: Alex, Email: alex@example.com

// TEST 3
getUserInfo(99).then(console.log);

// Expected output after approximately 1 second:
// Error: User not found

/*
Explanation:
fetchUserById receives a user ID and returns a Promise<User>.

It uses setTimeout to simulate an asynchronous API request
with a delay of one second.

Inside the callback, find() searches the users array for
a user whose ID matches the provided ID.

If the user exists, resolve() fulfills the Promise with
the complete User object.

Otherwise, reject() rejects the Promise with an Error.
The return statement prevents further execution of
the callback.

getUserInfo consumes this Promise using async/await.

If the Promise resolves, it extracts the user's name
and email and returns a formatted string.

If the Promise rejects, execution moves to the catch
block. The instanceof Error check safely narrows
the caught value from unknown to Error.

If the caught value is not an Error instance, the
function returns a generic error message.

Time Complexity: O(n)
- find() may examine all n users in the array.
- Formatting the resulting string is proportional
  to the length of the name and email.
- Assuming bounded string lengths, the overall
  complexity is O(n).
- The asynchronous delay is not CPU processing time.

Space Complexity: O(1)
- find() does not create an additional array.
- The Promise holds a reference to the existing
  user object rather than copying it.
- Excluding the generated output string, the
  additional space complexity is O(1).
*/
