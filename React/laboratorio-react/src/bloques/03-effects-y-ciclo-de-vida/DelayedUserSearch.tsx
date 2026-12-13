import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function DelayedUserSearch() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const url = `https://jsonplaceholder.typicode.com/users/${userId}`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("User not found");
        }

        const data = await response.json();

        setUser(data);
      } catch (error) {
        if (error instanceof Error) {
          console.log(error.message);
        }
      }
    }

    const timeout = setTimeout(() => {
      loadUser();
    }, 2000);

    return () => clearTimeout(timeout);
  }, [userId]);

  return (
    <div>
      <div>
        <button onClick={() => setUserId(1)}>User 1</button>
        <button onClick={() => setUserId(2)}>User 2</button>
        <button onClick={() => setUserId(3)}>User 3</button>
      </div>
      <div>
        {user ? (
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

This exercise practices useEffect cleanup when a dependency changes.

1. We create two states:

   userId
   user

2. userId represents the currently selected user.

3. The buttons update userId using:

   setUserId(...)

4. The useEffect depends on:

   [userId]

   This means the effect runs when the component mounts and every
   time userId changes.

5. Inside the effect, we create a setTimeout that waits 2000
   milliseconds before executing loadUser().

6. loadUser performs the HTTP request for the currently selected
   user.

7. setTimeout returns an identifier that we store in:

   const timeout = setTimeout(...);

8. The effect returns a cleanup function:

   return () => clearTimeout(timeout);

9. When userId changes, React runs the cleanup from the previous
   effect before executing the new effect.

10. This cancels the previous timeout if it has not executed yet.

For example:

userId = 1
    ↓
timeout for User 1

userId changes to 2
    ↓
cleanup cancels User 1 timeout
    ↓
new timeout for User 2

userId changes to 3
    ↓
cleanup cancels User 2 timeout
    ↓
new timeout for User 3

After 2 seconds, only the latest timeout executes.

11. The cleanup also runs if the component unmounts before the
    timeout finishes.

12. clearTimeout only cancels a timeout that has not executed yet.

    If the timeout has already executed and fetch() has started,
    clearTimeout cannot cancel the HTTP request itself.

FLOW

userId changes
      ↓
cleanup previous effect
      ↓
clearTimeout(previousTimeout)
      ↓
new effect runs
      ↓
new setTimeout
      ↓
wait 2 seconds
      ↓
loadUser()
      ↓
fetch selected user
      ↓
setUser(data)
      ↓
React renders user


TIME COMPLEXITY: O(1) per user selection

Changing userId creates one timeout and, if the timeout completes,
performs one request for a single user.

Ignoring network latency and response size, the local processing
is constant.

SPACE COMPLEXITY: O(1)

The component stores one numeric userId, one user object, and one
timeout identifier.

The amount of local memory used does not grow with a variable-size
collection.
*/
