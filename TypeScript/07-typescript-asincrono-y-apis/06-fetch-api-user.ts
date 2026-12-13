export {};

// Exercise 6 — Fetch API User

interface User {
  id: number;
  name: string;
  email: string;
}

// TODO:
// Implement fetchApiUser.
//
// Parameter: id: number
// Return type: Promise<User>
//
// 1. Fetch the user from:
//    https://api.jsonplaceholder.dev/users/{id}
//
// 2. Check response.ok.
//    Throw Error("Failed to fetch user") on HTTP errors.
//
// 3. Parse the JSON response as unknown.
//
// 4. Validate id, name and email.
//
// 5. Throw Error("Invalid user data") if validation fails.
//
// 6. Return an object containing id, name and email.

async function fetchApiUser(id: number): Promise<User> {
  const url = `https://jsonplaceholder.typicode.com/users/${id}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  const data: unknown = await response.json();

  if (
    typeof data !== "object" ||
    data === null ||
    !("id" in data) ||
    !("name" in data) ||
    !("email" in data) ||
    typeof data.id !== "number" ||
    typeof data.name !== "string" ||
    typeof data.email !== "string"
  ) {
    throw new Error("Invalid user data");
  }

  return {
    id: data.id,
    name: data.name,
    email: data.email,
  };
}

// TEST 1 — Existing user
fetchApiUser(1)
  .then(console.log)
  .catch((error) => console.error(error));

// Expected structure:
// {
//   id: 1,
//   name: "Leanne Graham",
//   email: "Sincere@april.biz"
// }

// TEST 2 — Nonexistent user
fetchApiUser(999)
  .then(console.log)
  .catch((error) => console.error(error.message));

// Expected output:
// Failed to fetch user

/*
Explanation:
This async function receives a user ID and retrieves
user information from a real REST API using fetch().

It returns a Promise<User> containing the validated
user information.

The response.ok property checks whether the HTTP
request was successful. If not, an Error is thrown.

The JSON response is initially stored as unknown
because external API data cannot be trusted without
runtime validation.

The function uses typeof, the in operator, and
null checking to validate the response structure.

TypeScript uses type narrowing to determine that
the required properties exist and have the correct
types after successful validation.

Finally, the function returns a new User object
containing only id, name, and email.

Time Complexity: O(n)
- Parsing the JSON response takes O(n), where n
  is the size of the JSON response.
- Validating and selecting the three required
  properties takes O(1).
- Network latency is not included.

Space Complexity: O(n)
- Parsing the JSON response requires O(n) space.
- The returned object requires O(1) additional
  space because it contains three properties.
*/
