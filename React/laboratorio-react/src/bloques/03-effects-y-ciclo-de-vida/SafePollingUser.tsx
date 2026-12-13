import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function SafePollingUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    let timeout: ReturnType<typeof setTimeout>;

    loadUser();

    async function loadUser() {
      setError("");

      const url = `https://jsonplaceholder.typicode.com/users/1`;
      try {
        setLoading(true);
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
          timeout = setTimeout(() => {
            loadUser();
          }, 5000);
        }
      }
    }

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return (
    <div>
      {loading ? (
        "loading..."
      ) : error ? (
        <p>{error}</p>
      ) : user ? (
        <>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </>
      ) : (
        ""
      )}
    </div>
  );
}

/*
EXPLANATION

This component implements safe polling using recursive setTimeout
instead of setInterval.

The purpose is to guarantee that a new request does not start while
the previous request is still running.

1. The useEffect runs once when the component mounts because its
   dependency array is empty:

   []

2. An AbortController is created for the lifetime of the effect.

3. A timeout variable is declared outside loadUser:

   let timeout: ReturnType<typeof setTimeout>;

   This allows both loadUser and the effect cleanup function to
   access the same timeout.

4. loadUser is executed immediately when the component mounts.

   This performs the first request without waiting 5 seconds.

5. Before every request:

   setError("");
   setLoading(true);

   clears the previous error and activates the loading state.

6. fetch receives:

   controller.signal

   which allows the active request to be cancelled when the
   component unmounts.

7. If the response is unsuccessful, an Error is thrown.

8. If fetch is intentionally cancelled, it produces an AbortError.

   AbortError is ignored because cancelling the request during
   cleanup is expected behavior.

9. Normal errors are stored in the error state.

10. The finally block executes when the request finishes.

11. Before changing state or scheduling another request, we check:

    controller.signal.aborted

    If the effect has already been cleaned up, no more work should
    be scheduled.

12. After the request finishes, a new timeout is created:

    timeout = setTimeout(() => {
      loadUser();
    }, 5000);

13. This means that the 5-second delay begins AFTER the previous
    request finishes.

    Therefore, requests cannot overlap.


SAFE POLLING FLOW

Component mounts
      ↓
loadUser()
      ↓
Request A starts
      ↓
Request A finishes
      ↓
wait 5 seconds
      ↓
Request B starts
      ↓
Request B finishes
      ↓
wait 5 seconds
      ↓
Request C starts


WHY NOT setInterval?

With setInterval:

Request A starts
      ↓
5 seconds pass
      ↓
Request B may start even if Request A is still running

This can create overlapping requests.

With recursive setTimeout:

Request A must finish
      ↓
then wait 5 seconds
      ↓
Request B starts

Only one request is active at a time.


CLEANUP FLOW

Component unmounts
      ↓
clearTimeout(timeout)
      ↓
controller.abort()
      ↓
active fetch is cancelled
      ↓
finally detects controller.signal.aborted === true
      ↓
no new timeout is scheduled


TIME COMPLEXITY: O(1) per polling cycle

Each cycle fetches and processes one fixed-size user object.

Ignoring network latency, the local processing performed for each
request is constant.

If the API returned a response of size R, processing that response
could instead require O(R).


SPACE COMPLEXITY: O(1)

The component stores:

- one user
- one loading state
- one error state
- one AbortController
- one timeout

Only one request and one scheduled timeout are active at a time,
so memory usage does not grow with the number of polling cycles.
*/
