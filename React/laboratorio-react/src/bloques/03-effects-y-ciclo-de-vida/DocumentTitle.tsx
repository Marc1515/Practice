import { useEffect, useState } from "react";

function DocumentTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <div>Count: {count}</div>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
    </div>
  );
}

export default DocumentTitle;

/*
EXPLANATION

This exercise introduces the useEffect hook and shows how React
can synchronize state with an external system.

1. We create a count state using:

   const [count, setCount] = useState(0);

2. The Increment button updates count using the functional form
   of setState:

   setCount((prev) => prev + 1);

3. Updating count causes React to render the component again.

4. We use useEffect to synchronize count with document.title:

   useEffect(() => {
     document.title = `Count: ${count}`;
   }, [count]);

5. The dependency array contains count.

   This means the effect runs:
   - after the initial render
   - every time count changes

6. document.title is considered an external system because it
   exists outside React's JSX rendering process.

7. The button only updates React state.

   The synchronization with the browser title is handled
   separately by useEffect.

FLOW

User clicks Increment
        ↓
setCount updates state
        ↓
React renders again
        ↓
count changed
        ↓
useEffect runs
        ↓
document.title is updated


TIME COMPLEXITY: O(1)

Each click performs a constant number of operations:
updating a number, rendering a fixed amount of JSX, and
updating the document title.

SPACE COMPLEXITY: O(1)

The component stores one numeric state value and does not create
data structures whose size depends on the input.
*/
