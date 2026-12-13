import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserLoaderWithError() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUser() {
      try {
        const url = "https://jsonplaceholder.typicode.com/users/1";

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("User not found");
        }

        const data = await response.json();

        setUser(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        }
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  return (
    <div>
      <div>
        {loading ? (
          "Loading"
        ) : error ? (
          <p>{error}</p>
        ) : user ? (
          <>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
          </>
        ) : (
          <p>No user found</p>
        )}
      </div>
    </div>
  );
}

/*
EXPLANATION

This exercise practices asynchronous data fetching with useEffect,
error handling, loading state, and safe conditional rendering.

1. We define a User interface with:
   - id
   - name
   - email

2. We create three states:

   user
   loading
   error

   user starts as null because no user has been loaded yet.

   loading starts as true because the request is initially in progress.

   error starts as an empty string because no error has happened yet.

3. We use useEffect with an empty dependency array:

   []

   so the request runs when the component mounts.

4. Inside useEffect, we define an async function called loadUser.

5. The request is wrapped inside try / catch / finally.

6. Inside try:

   - fetch() performs the HTTP request.
   - response.ok verifies whether the HTTP response was successful.
   - response.json() converts the response body into JavaScript data.
   - setUser(data) stores the received user.

7. If something fails, execution jumps to catch.

8. The caught value is treated safely by checking:

   error instanceof Error

   This allows us to access error.message and store it in the
   error state.

9. finally always executes, whether the request succeeds or fails.

   We use it to call:

   setLoading(false);

   This guarantees that the loading state always finishes.

10. The component uses conditional rendering in this order:

    loading
    error
    user
    fallback

11. If loading is true, we display:

    Loading

12. If loading is false and error contains a message, we display
    the error.

13. If there is no error and user exists, we display the user data.

14. The condition:

    user ? (...)

    also narrows the type from:

    User | null

    to:

    User

    inside that JSX block.

15. A final fallback displays "No user found" if none of the previous
    states apply.

FLOW

Component mounts
      ↓
useEffect runs
      ↓
loadUser()
      ↓
try
      ↓
fetch request
      ↓
success ──────────────── failure
  ↓                         ↓
setUser(data)              catch
  ↓                         ↓
  └────────── finally ← setError(...)
               ↓
        setLoading(false)
               ↓
        React renders again
               ↓
     user data or error


TIME COMPLEXITY: O(1)

The component performs one request and renders a fixed amount
of information for a single user.

Ignoring network latency and response size, the local processing
is constant.

SPACE COMPLEXITY: O(1)

The component stores one user object, one boolean loading state,
and one error string.

The local memory usage does not grow with a variable-size collection.
*/
