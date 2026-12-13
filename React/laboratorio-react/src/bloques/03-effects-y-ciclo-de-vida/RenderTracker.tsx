import { useEffect, useState } from "react";

function RenderTracker() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  useEffect(() => {
    console.log("Effect A");
  });
  useEffect(() => {
    console.log("Effect B");
  }, []);
  useEffect(() => {
    console.log("Effect C");
  }, [count]);

  return (
    <div>
      <div>Count: {count}</div>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <input
        type="text"
        value={name}
        onChange={(event) => {
          setName(event.target.value);
        }}
      />
    </div>
  );
}

export default RenderTracker;

/*
EXPLANATION

This exercise demonstrates how the dependency array changes
the behavior of useEffect.

1. Effect A does not have a dependency array:

   useEffect(() => {
     console.log("Effect A");
   });

   This effect runs after the initial render and after every
   subsequent render.

   Changing count causes a render, so Effect A runs.
   Changing name also causes a render, so Effect A runs again.

2. Effect B has an empty dependency array:

   useEffect(() => {
     console.log("Effect B");
   }, []);

   This effect runs when the component mounts.

   Changes to count or name do not cause this effect to run again.

3. Effect C depends on count:

   useEffect(() => {
     console.log("Effect C");
   }, [count]);

   This effect runs after the initial mount and every time
   the count value changes.

   Changing name does not trigger Effect C because name is not
   included in its dependency array.

4. Updating state with setCount or setName causes React to
   render the component again.

5. The dependency array determines whether the effect should
   execute after that render.

SUMMARY

No dependency array:
Runs after every render.

Empty dependency array []:
Runs when the component mounts.

Dependency array [count]:
Runs on mount and whenever count changes.

6. In development, React StrictMode may execute mount effects
   twice.

   This behavior helps detect unsafe side effects and does not
   mean that the effect normally runs twice in production.


TIME COMPLEXITY: O(1)

Each effect performs a constant-time console.log operation and
the component renders a fixed number of elements.

SPACE COMPLEXITY: O(1)

The component stores two state values and does not create data
structures whose size depends on the input.
*/
