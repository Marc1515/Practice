import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

export default function UserSearchDashboard() {
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const hasUser = user !== null;

  function changeId(value: string) {
    setUserId(value);
  }

  useEffect(() => {
    if (userId === "") {
      setUser(null);
      setError("");
      setLoading(false);
      return;
    }
    const controller = new AbortController();

    const url = `https://jsonplaceholder.typicode.com/users/${userId}`;

    async function loadUser() {
      try {
        setLoading(true);
        setUser(null);
        setError("");
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error("User not found");
        }

        const data = await response.json();

        setUser(data);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        if (error instanceof Error) {
          console.log(error.name);
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    const timeout = setTimeout(() => {
      loadUser();
    }, 800);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [userId]);

  return (
    <div>
      <input
        type="number"
        value={userId}
        onChange={(event) => changeId(event.target.value)}
      />

      {loading && <p>loading...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && user && (
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>Website: {user.website}</p>
        </div>
      )}

      <p>User loaded: {hasUser ? "Yes" : "No"}</p>
    </div>
  );
}

/*
EXPLANATION

This component implements a debounced user search that combines
controlled inputs, useEffect, asynchronous requests, cleanup,
AbortController, error handling, and derived state.

1. userId stores the current value of the controlled input.

2. user stores the successfully loaded user or null when no user
   is currently available.

3. loading represents whether a request is currently running.

4. error stores an error message when the request fails.

5. hasUser is derived state:

   const hasUser = user !== null;

   It does not need its own useState because its value can always
   be calculated directly from user.

6. The useEffect depends on:

   [userId]

   Therefore, it runs whenever the searched user ID changes.

7. If userId is empty, the component immediately resets:

   user
   error
   loading

   and returns without scheduling a request.

8. For a valid userId, an AbortController is created.

9. The request is not executed immediately.

   A timeout waits 800 milliseconds before calling loadUser.

10. This creates a debounce.

    If userId changes before the 800 milliseconds finish, React
    runs the previous effect cleanup.

11. The cleanup calls:

    clearTimeout(timeout)

    which prevents the previous scheduled request from starting.

12. The cleanup also calls:

    controller.abort()

    which cancels the previous request if it has already started.

13. When loadUser starts, it resets the request state:

    setLoading(true);
    setUser(null);
    setError("");

14. fetch receives:

    controller.signal

    allowing the request to be cancelled.

15. If response.ok is false, an Error is thrown.

16. An intentionally cancelled request produces an AbortError.

    AbortError is ignored because cancellation is expected behavior.

17. Other Error objects store their message in the error state.

18. The finally block sets loading to false only when the request
    has not been aborted.

    This prevents an outdated request from modifying the state of
    a newer search.

19. Conditional rendering uses &&.

    loading && ...

    displays the loading state.

    error && ...

    displays the error.

    !loading && !error && user && ...

    displays the user only after a successful request.

20. Because hasUser is calculated from user, the UI always knows
    whether a valid user is currently loaded without maintaining
    duplicated state.


DEBOUNCE FLOW

User types "1"
      ↓
timeout scheduled for 800ms

User changes input before 800ms
      ↓
cleanup runs
      ↓
clearTimeout()
      ↓
previous request never starts
      ↓
new timeout is scheduled


REQUEST FLOW

800ms without changes
      ↓
loadUser()
      ↓
loading = true
      ↓
fetch
      ↓
success / error
      ↓
loading = false


ABORT FLOW

Request A is running
      ↓
userId changes
      ↓
cleanup runs
      ↓
controller.abort()
      ↓
Request A throws AbortError
      ↓
AbortError is ignored
      ↓
Request B becomes the active search


TIME COMPLEXITY: O(1) per search

Each request fetches and processes one fixed-size user object.

Creating or cancelling the timeout and AbortController are constant-time
operations.

Ignoring network latency, the local processing performed for each
search is O(1).

If the API returned a response containing N elements, processing that
response could instead require O(N).


SPACE COMPLEXITY: O(1)

The component stores a fixed number of state values, one user object,
one timeout, and one AbortController.

Only the active search resources are kept in memory, so space usage
does not grow with the number of searches.
*/
