import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserLoader() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const url = "https://jsonplaceholder.typicode.com/users/1";

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("User not found");
      }

      const data = await response.json();

      setUser(data);
      setLoading(false);
    }

    loadUser();
  }, []);

  console.log(user);
  return (
    <div>
      {loading || user === null ? (
        "Loading..."
      ) : (
        <>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </>
      )}
    </div>
  );
}

/*
EXPLANATION

This exercise practices how to perform an asynchronous request
inside useEffect and how to render loading and fetched data safely.

1. We define a User interface with:
   - id
   - name
   - email

2. We create two states:

   user
   loading

   user starts as null because no data has been loaded yet.

   loading starts as true because the request is still in progress.

3. The user state is typed as:

   User | null

   This means the state can contain either a valid User object
   or null.

4. We use useEffect with an empty dependency array:

   []

   so the request is executed when the component mounts.

5. We do not make the useEffect callback itself async.

   Instead, we define an async function inside the effect:

   async function loadUser() {
     ...
   }

6. We execute loadUser() inside the effect.

7. fetch() performs the HTTP request.

8. We check response.ok before processing the response.

9. response.json() converts the JSON response into a JavaScript
   object.

10. We store the received data with:

    setUser(data);

11. After the request finishes successfully, we set:

    setLoading(false);

12. The component uses conditional rendering:

    loading || user === null

    If either condition is true, "Loading..." is displayed.

13. If the condition is false, TypeScript knows that user cannot
    be null, so we can safely access:

    user.name
    user.email

FLOW

Component mounts
      ↓
useEffect runs
      ↓
loadUser() executes
      ↓
fetch request
      ↓
response.json()
      ↓
setUser(data)
      ↓
setLoading(false)
      ↓
React renders again
      ↓
user data is displayed


TIME COMPLEXITY: O(1)

The component performs one request and renders a fixed amount
of information from a single user.

Ignoring the network cost and response size, the local processing
performed by the component is constant.

SPACE COMPLEXITY: O(1)

The component stores one user object and one boolean loading state.

The amount of local memory used does not grow with a variable-size
collection.
*/
