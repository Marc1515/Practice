import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function AbortableUserSearch() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const url = `https://jsonplaceholder.typicode.com/users/${userId}`;
    const controller = new AbortController();

    async function loadUser() {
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
          console.log(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      controller.abort();
    };
  }, [userId]);

  return (
    <div>
      <div>
        <button onClick={() => setUserId(1)}>User 1</button>
        <button onClick={() => setUserId(2)}>User 2</button>
        <button onClick={() => setUserId(3)}>User 3</button>
      </div>
      <div>
        {loading ? (
          "Loading..."
        ) : user ? (
          <>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
          </>
        ) : (
          <p>User not found</p>
        )}
      </div>
    </div>
  );
}

/*
EXPLANATION

This exercise practices how to cancel an active fetch request
using AbortController and how to prevent outdated requests from
updating the UI.

1. We create an AbortController inside useEffect:

   const controller = new AbortController();

2. Every effect execution gets its own controller.

3. We pass the controller signal to fetch:

   fetch(url, {
     signal: controller.signal,
   });

4. The effect depends on userId:

   [userId]

   Therefore, every time userId changes, React prepares to run
   the effect again.

5. Before running the new effect, React executes the cleanup
   function from the previous effect.

6. The cleanup calls:

   controller.abort();

   This cancels the previous fetch request if it is still active.

7. When a fetch is aborted, the promise rejects and execution
   enters the catch block.

8. An aborted fetch normally produces an error whose name is:

   "AbortError"

9. We detect that case with:

   if (
     error instanceof Error &&
     error.name === "AbortError"
   ) {
     return;
   }

   This prevents an intentional cancellation from being treated
   as a normal application error.

10. Other Error objects can still be handled normally using:

    error.name
    error.message

11. The finally block normally stops the loading state.

12. However, an old aborted request should not set loading to
    false while a newer request is still running.

13. We therefore check:

    controller.signal.aborted

    before updating the loading state.

14. If the controller was aborted, that request is no longer
    responsible for the current UI state.

FLOW

User 1 request starts
        ↓
loading = true

User selects User 2
        ↓
cleanup for User 1
        ↓
controller.abort()
        ↓
User 1 fetch rejects with AbortError
        ↓
AbortError is ignored
        ↓
old request does not set loading = false

Meanwhile:
User 2 request starts
        ↓
loading remains true
        ↓
request completes
        ↓
setUser(data)
        ↓
setLoading(false)


TIME COMPLEXITY: O(1) per request

Each selection creates one AbortController and performs one request
for a single user.

Ignoring network latency and response size, the local processing
is constant.

SPACE COMPLEXITY: O(1)

The component stores a fixed number of state values and one
AbortController per active effect.

The local memory usage does not grow with a variable-size
collection.
*/
