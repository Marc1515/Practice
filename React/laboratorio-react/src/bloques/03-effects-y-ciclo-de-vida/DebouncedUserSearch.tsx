import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function DebouncedUserSearch() {
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function changeId(event: string) {
    const newUserId = event;

    setUserId(newUserId);
  }

  useEffect(() => {
    if (userId === "") {
      setUser(null);
      setError("");
      return;
    }

    const controller = new AbortController();

    async function handleUser() {
      try {
        setLoading(true);
        setError("");
        setUser(null);

        const url = `https://jsonplaceholder.typicode.com/users/${userId}`;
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
          console.log(error.message);
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    const timeout = setTimeout(() => {
      handleUser();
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
      <div>
        {loading ? (
          "loading..."
        ) : user ? (
          <>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
          </>
        ) : (
          <p>{error}</p>
        )}
      </div>
    </div>
  );
}

/*
EXPLANATION

This component implements a debounced user search using useEffect,
setTimeout, AbortController, and fetch.

1. userId stores the current value of the controlled input.

2. Every time userId changes, the useEffect runs because userId
   is included in the dependency array.

3. If userId is empty, the effect returns immediately and no
   request is scheduled.

4. A new AbortController is created for every effect execution.

5. A timeout is created with setTimeout.

   The request does not start immediately. It waits 800 ms.

6. If userId changes before the 800 ms have passed, React runs
   the cleanup function from the previous effect.

7. The cleanup calls:

   clearTimeout(timeout)

   This prevents the previous scheduled request from starting.

8. The cleanup also calls:

   controller.abort()

   If the fetch request has already started, it is cancelled.

9. After 800 ms without another userId change, handleUser runs.

10. Before starting the request, the component resets the
    request-related state:

    setLoading(true)
    setError("")
    setUser(null)

11. fetch receives the AbortController signal:

    fetch(url, {
      signal: controller.signal,
    })

    This allows the request to be cancelled later.

12. If the server responds with an unsuccessful status,
    an Error is thrown.

13. If the request was intentionally cancelled, fetch rejects
    with an AbortError.

14. AbortError is ignored because it is an expected cancellation,
    not an application error.

15. Other Error objects are handled normally and their message
    is stored in the error state.

16. The finally block stops loading only if the current request
    was not aborted.

    This prevents an old cancelled request from changing the
    loading state of a newer request.

17. The component renders one of three states:

    - Loading
    - User information
    - Error message


DEBOUNCE FLOW

User types "1"
        ↓
timeout scheduled for 800ms

User types "12" after 300ms
        ↓
previous cleanup runs
        ↓
clearTimeout()
        ↓
new timeout scheduled

User stops typing
        ↓
800ms passes
        ↓
fetch starts


ABORT FLOW

Request A starts
        ↓
user changes userId
        ↓
cleanup Request A
        ↓
controller.abort()
        ↓
Request A throws AbortError
        ↓
AbortError is ignored

Meanwhile, Request B becomes the active request.


TIME COMPLEXITY: O(1) per input change for local operations.

Creating or cancelling a timeout and AbortController are constant-time
operations.

For this API, each request returns one fixed-size user object, so the
local processing can also be considered O(1).

More generally, parsing a response of size R would be O(R).

SPACE COMPLEXITY: O(1)

The component stores a fixed number of state values, one timer,
one AbortController, and one user object for the active search.

The amount of local memory does not grow with the number of searches.
*/
