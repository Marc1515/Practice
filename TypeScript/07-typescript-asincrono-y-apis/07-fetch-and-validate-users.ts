export {};

// Exercise 7 — Fetch and Validate Users

interface User {
  id: number;
  name: string;
  email: string;
}

// TODO 1:
// Implement fetchUsers.
//
// Return type: Promise<User[]>
//
// Fetch all users from:
// https://jsonplaceholder.typicode.com/users
//
// Validate the HTTP response.
//
// Parse the JSON as unknown.
//
// Check that the response is an array.
//
// Validate EVERY element:
// - id: number
// - name: string
// - email: string
//
// Throw Error("Invalid users data") if
// the array or any element is invalid.
//
// Return a new array containing only
// id, name and email.

async function fetchUsers(): Promise<User[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Invalid users data");
  }

  const allChecked = data.every((item: unknown): item is User => {
    if (
      typeof item !== "object" ||
      item === null ||
      !("id" in item) ||
      !("name" in item) ||
      !("email" in item) ||
      typeof item.id !== "number" ||
      typeof item.name !== "string" ||
      typeof item.email !== "string"
    ) {
      return false;
    }
    return true;
  });

  if (!allChecked) {
    throw new Error("Invalid users data");
  }
  return data.map((item) => {
    return {
      id: item.id,
      name: item.name,
      email: item.email,
    };
  });
}

// TODO 2:
// Implement getUserEmails.
//
// Parameter: domain: string
// Return type: Promise<string[]>
//
// Use fetchUsers().
//
// Filter users whose email ends with
// the given domain preceded by a dot.
//
// Return an array of matching emails.

async function getUserEmails(domain: string): Promise<string[]> {
  const users = await fetchUsers();

  const usersSameDomain = users.filter((user) =>
    user.email.endsWith(`.${domain}`),
  );

  return usersSameDomain.map((user) => user.email);
}

// TEST 1
fetchUsers()
  .then((users) => {
    console.log(users);
    console.log("Total users:", users.length);
  })
  .catch((error) => console.error(error.message));

// Expected:
// An array of 10 users containing only
// id, name and email.
// Total users: 10

// TEST 2
getUserEmails("biz")
  .then(console.log)
  .catch((error) => console.error(error.message));

// Expected:
// An array containing emails that end in ".biz".

/*
Explanation:

fetchUsers():
This function retrieves a list of users from a REST API
using fetch() and async/await.

It checks response.ok to detect HTTP errors and parses
the JSON response as unknown, since external data
should not be trusted without validation.

Array.isArray() checks that the response is an array.

The every() method validates each element using a
type predicate (item is User), checking that it is
a non-null object containing id, name and email
with their expected types.

If the validation fails, the function throws an Error.

Finally, map() creates a new array containing only
the id, name and email properties of each user.

getUserEmails():
This function calls fetchUsers() using await to obtain
the validated array of users.

It uses filter() and endsWith() to select users whose
email addresses end with a dot followed by the
specified domain.

It then uses map() to return an array containing
only the matching email addresses.

Errors from fetchUsers() propagate to the caller.

Time Complexity: O(n + S)
- Parsing the JSON takes O(S), where S is the
  response size.
- every() validates up to n users: O(n).
- map() creates n public users: O(n).
- filter() and the final map() traverse up to n users.
- Email suffix comparisons also depend on string length.
- With bounded user data and email lengths, the
  overall complexity simplifies to O(n).

Space Complexity: O(n + S)
- The parsed JSON occupies O(S) space.
- The public user array requires O(n) space.
- The filtered array and returned email array
  require up to O(n) additional space.
- With bounded user data, this simplifies to O(n).
*/
