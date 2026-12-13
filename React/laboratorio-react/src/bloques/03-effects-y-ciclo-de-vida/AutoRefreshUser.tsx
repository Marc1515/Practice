import { useState, useEffect } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function AutoRefreshUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUser() {
      try {
        setError("");
        setLoading(true);

        const url = `https://jsonplaceholder.typicode.com/users/1`;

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

    const interval = setInterval(() => {
      loadUser();
    }, 5000);

    return () => {
      clearInterval(interval);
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
          <div>Name: {user.name}</div>
          <div>Email: {user.email}</div>
        </>
      ) : (
        ""
      )}
    </div>
  );
}

/*
EXPLANATION

This component implements polling: automatically requesting fresh
data at a fixed time interval.

1. The component stores three pieces of state:

   - user: the successfully loaded user.
   - loading: whether a request is currently running.
   - error: the current request error message.

2. useEffect has an empty dependency array:

   []

   Therefore, the polling setup is created when the component mounts.

3. loadUser is an asynchronous function responsible for fetching
   the user.

4. Before every request, the previous error is cleared:

   setError("");

   and loading is activated:

   setLoading(true);

5. fetch requests a single user from the API.

6. If response.ok is false, an Error is thrown.

7. If the request succeeds, the returned data is stored in user.

8. If an Error occurs, its message is stored in the error state.

9. The finally block always runs after the request finishes,
   successfully or unsuccessfully.

   It sets:

   setLoading(false);

10. loadUser() is called once immediately:

    loadUser();

    This is important because setInterval does not execute its
    callback immediately.

    Without this call, the user would have to wait 5 seconds for
    the first request.

11. setInterval executes loadUser every 5000 milliseconds:

    const interval = setInterval(() => {
      loadUser();
    }, 5000);

12. The effect cleanup removes the interval:

    clearInterval(interval);

    This prevents the interval from continuing after the component
    has been unmounted.


POLLING FLOW

Component mounts
      ↓
loadUser() immediately
      ↓
fetch user
      ↓
5 seconds
      ↓
loadUser()
      ↓
fetch user
      ↓
5 seconds
      ↓
loadUser()
      ↓
...


CLEANUP FLOW

Component unmounts
      ↓
useEffect cleanup runs
      ↓
clearInterval(interval)
      ↓
polling stops


TIME COMPLEXITY: O(1) per request

Each polling cycle fetches and processes one fixed-size user object.

Ignoring network latency, the local work performed for each request
is constant.

If the response contained R elements instead, processing the response
could become O(R).


SPACE COMPLEXITY: O(1)

The component stores a fixed number of state values and one interval.

Memory usage does not grow with the number of polling cycles.
*/
