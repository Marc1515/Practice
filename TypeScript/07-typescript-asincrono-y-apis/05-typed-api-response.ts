export {};

// Exercise 5 — Typed API Response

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
// Define a generic discriminated union ApiResponse<T>.
//
// Success:
// {
//   success: true;
//   data: T;
// }
//
// Failure:
// {
//   success: false;
//   error: string;
// }

interface Successs<T> {
  success: true;
  data: T;
}

interface Failure {
  success: false;
  error: string;
}

type ApiResponse<T> = Successs<T> | Failure;

// TODO 2:
// Implement fetchUserResponse.
//
// Parameter: id: number
// Return type: Promise<ApiResponse<User>>
//
// Simulate a 1-second delay using setTimeout.
// Find the user by ID.
//
// If found:
// Resolve with { success: true, data: user }
//
// If not found:
// Resolve with { success: false, error: "User not found" }

function fetchUserResponse(id: number): Promise<ApiResponse<User>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = users.find((user) => user.id === id);

      if (!user) {
        return resolve({
          success: false,
          error: "User not found",
        });
      }

      resolve({
        success: true,
        data: user,
      });
    }, 1000);
  });
}

// TODO 3:
// Implement getUserSummary.
//
// Parameter: id: number
// Return type: Promise<string>
//
// Use async/await.
//
// If success is true:
// Return "Name: Marc, Email: marc@example.com"
//
// Otherwise:
// Return "Error: User not found"

async function getUserSummary(id: number): Promise<string> {
  try {
    const response = await fetchUserResponse(id);

    if (response.success === true) {
      return `Name: ${response.data.name}, Email: ${response.data.email}`;
    } else {
      return `Error: ${response.error}`;
    }
  } catch (error) {
    if (error instanceof Error) {
      return `Error: ${error.message}`;
    }

    return "Error: Unknown error";
  }
}

// TEST 1
getUserSummary(1).then(console.log);

// Expected output after approximately 1 second:
// Name: Marc, Email: marc@example.com

// TEST 2
getUserSummary(2).then(console.log);

// Expected output after approximately 1 second:
// Name: Alex, Email: alex@example.com

// TEST 3
getUserSummary(99).then(console.log);

// Expected output after approximately 1 second:
// Error: User not found

/*
Explanation:
This exercise implements a generic API response using
a discriminated union and asynchronous functions.

Success<T> represents a successful response containing
data of type T.

Failure represents an unsuccessful response containing
an error message.

ApiResponse<T> combines both types using a discriminated
union. The success property allows TypeScript to
determine which response type is being handled.

fetchUserResponse:
- Returns a Promise<ApiResponse<User>>.
- Simulates an asynchronous API request using setTimeout.
- Uses find() to search for a user by ID.
- Resolves with a success response if the user exists.
- Resolves with a failure response if the user is not found.

getUserSummary:
- Uses async/await to consume the API response.
- Checks the success property to narrow the union.
- Returns formatted user information when successful.
- Returns the API error message when unsuccessful.
- Uses try/catch to handle unexpected Promise rejections.
- Uses instanceof Error to safely access error.message.

Unlike the previous exercise, a user not found does not
reject the Promise. Instead, the Promise resolves with
a response object containing success: false.

Time Complexity: O(n)
- find() may iterate over all n users.
- Formatting the output takes O(L), where L is the
  length of the generated message.
- Total: O(n + L), simplified to O(n) when string
  lengths are bounded.
- The asynchronous delay is not CPU processing time.

Space Complexity: O(1) auxiliary space
- find() does not create an additional array.
- The Promise references the existing User object.
- The response object requires constant additional space.
- The formatted output string requires O(L) space.
*/
