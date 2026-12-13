import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  address: {
    street: string;
    city: string;
  };
}

export default function FilteredUserSearch() {
  const [userId, setUserId] = useState("1");
  const [includeAddress, setIncludeAddress] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function changeId(value: string) {
    const newValue = value;

    setUserId(newValue);
  }

  function handleincludedAddress(checked: boolean) {
    setIncludeAddress(checked);
  }

  useEffect(() => {
    if (userId === "") {
      setUser(null);
      return;
    }
    const controller = new AbortController();

    loadUser();

    async function loadUser() {
      try {
        setLoading(true);
        setError("");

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
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    return () => {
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
      <input
        type="checkbox"
        checked={includeAddress}
        onChange={(event) => handleincludedAddress(event.target.checked)}
      />
      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && user && (
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>

          {includeAddress && (
            <>
              <p>City: {user.address.city}</p>
              <p>Street: {user.address.street}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/*
EXPLANATION

This component fetches a user based on a controlled userId input
and optionally displays the user's address using a checkbox.

1. userId stores the value entered in the number input.

2. includeAddress stores whether the address information should
   be displayed.

3. user stores the user returned by the API.

4. loading represents whether a request is currently running.

5. error stores an error message if the request fails.

6. The userId input is controlled by React:

   value={userId}

   Every change updates the userId state.

7. The checkbox is also controlled:

   checked={includeAddress}

   event.target.checked already contains the new boolean value,
   so it can be stored directly.

8. The useEffect depends only on:

   [userId]

   This means the effect runs when the requested user changes.

9. includeAddress is intentionally NOT a dependency.

   It only controls what is rendered and does not affect:

   - the request URL
   - the fetch configuration
   - the requested data

   Therefore, changing the checkbox does not cause an unnecessary
   API request.

10. If userId is empty, no request is performed.

    The previous user is removed so invalid data is not displayed.

11. Every effect execution creates a new AbortController.

12. The controller signal is passed to fetch:

    fetch(url, {
      signal: controller.signal,
    });

13. Before starting a request:

    setLoading(true);
    setError("");

    prepares the UI for the new request.

14. If response.ok is false, an Error is thrown.

15. If the effect is cleaned up while the request is still active,
    controller.abort() cancels the request.

16. An intentionally cancelled request produces an AbortError.

    AbortError is ignored because cancellation is expected behavior.

17. Other errors are stored in the error state.

18. The finally block disables loading only if the request was not
    aborted.

    This prevents an outdated request from modifying the state after
    a newer effect has started.

19. The effect cleanup executes:

    controller.abort();

    when userId changes or when the component unmounts.

20. Conditional rendering uses && instead of nested ternaries.

    loading && ...

    renders the loading message only when loading is true.

    error && ...

    renders the error only when an error exists.

    !loading && !error && user && ...

    renders the user only when the request has finished successfully.

21. The basic user information is rendered once:

    Name
    Email

22. The address is rendered separately using:

    includeAddress && ...

    Therefore, changing includeAddress only affects the UI and does
    not trigger another fetch.


DEPENDENCY FLOW

userId changes
      ↓
previous effect cleanup
      ↓
previous request is aborted
      ↓
new effect runs
      ↓
new user is fetched


CHECKBOX FLOW

includeAddress changes
      ↓
component re-renders
      ↓
no useEffect execution
      ↓
address is shown or hidden


TIME COMPLEXITY: O(1) per request

The API returns one fixed-size user object, so the local processing
performed after each request is constant.

Changing includeAddress also requires only constant-time conditional
rendering.

If the API returned a collection of N users instead, processing that
collection could require O(N).


SPACE COMPLEXITY: O(1)

The component stores a fixed number of state values, one user object,
and one AbortController for the active request.

Memory usage does not grow with the number of searches.
*/
