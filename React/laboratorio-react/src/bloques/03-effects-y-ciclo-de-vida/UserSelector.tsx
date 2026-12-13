import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserSelector() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUser() {
      try {
        setLoading(true);
        setError("");

        const url = `https://jsonplaceholder.typicode.com/users/${userId}`;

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
          "loading"
        ) : error ? (
          <p>{error}</p>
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

This exercise practices how to run an effect again when one of
its dependencies changes.

1. We create four states:

   userId
   user
   loading
   error

2. userId represents the currently selected user.

3. The buttons update userId:

   setUserId(1)
   setUserId(2)
   setUserId(3)

4. The useEffect dependency array contains:

   [userId]

   This means the effect runs:

   - when the component mounts
   - every time userId changes

5. When a new request starts, we reset the request state:

   setLoading(true);
   setError("");

   This ensures the UI displays the loading state while the
   new user is being fetched.

6. The API URL is generated dynamically using userId.

7. fetch() performs the request for the selected user.

8. response.ok is checked to detect unsuccessful HTTP responses.

9. response.json() converts the response body into JavaScript data.

10. The returned user is stored with:

    setUser(data);

11. If the request fails, the catch block checks whether the
    caught value is an Error and stores its message.

12. The finally block always executes:

    setLoading(false);

    This guarantees that loading finishes whether the request
    succeeds or fails.

13. The component uses conditional rendering in this order:

    loading
    error
    user
    fallback

14. The important concept is that changing userId triggers a new
    effect because userId is included in the dependency array.

FLOW

Component mounts
      ↓
userId = 1
      ↓
useEffect runs
      ↓
fetch user 1
      ↓
display user 1

User clicks "User 2"
      ↓
setUserId(2)
      ↓
React renders again
      ↓
userId changed
      ↓
useEffect runs again
      ↓
loading = true
      ↓
fetch user 2
      ↓
setUser(user2)
      ↓
loading = false
      ↓
display user 2


TIME COMPLEXITY: O(1) per request

Each user selection performs one request and processes a fixed
amount of information for a single user.

Ignoring network latency and response size, the local processing
performed by the component is constant.

SPACE COMPLEXITY: O(1)

The component stores one user object, one numeric userId,
one boolean loading state, and one error string.

The amount of local memory used does not grow with a
variable-size collection.
*/
