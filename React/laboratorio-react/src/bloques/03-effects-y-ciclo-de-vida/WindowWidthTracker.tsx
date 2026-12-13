import { useEffect, useState } from "react";

export default function WindowWidthTracker() {
  const [width, setWidth] = useState(window.innerWidth);

  function handleResize() {
    setWidth(window.innerWidth);
  }

  useEffect(() => {
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <div>Window width: {width}px</div>;
}

/*
EXPLANATION

This exercise practices how to use useEffect with browser event
listeners and how to clean them up correctly.

1. We initialize width with the current browser window width:

   const [width, setWidth] = useState(window.innerWidth);

2. We create handleResize to read the latest window width and
   update the React state:

   setWidth(window.innerWidth);

3. Inside useEffect, we register a resize event listener:

   window.addEventListener("resize", handleResize);

4. We pass handleResize as a function reference instead of
   executing it immediately.

5. Every time the browser window is resized, the browser executes
   handleResize.

6. handleResize updates width, causing React to render the
   component again with the new value.

7. The effect uses an empty dependency array:

   []

   so the listener is registered when the component mounts.

8. The effect returns a cleanup function:

   return () => {
     window.removeEventListener("resize", handleResize);
   };

9. The cleanup removes the listener when the component unmounts.

10. addEventListener and removeEventListener must receive the same
    function reference.

    Using handleResize in both places guarantees that the browser
    can correctly remove the registered listener.

11. Writing a new arrow function in both places would create two
    different function references, so removeEventListener would
    not remove the original listener.

FLOW

Component mounts
      ↓
useEffect runs
      ↓
resize listener is registered
      ↓
window is resized
      ↓
handleResize runs
      ↓
setWidth(window.innerWidth)
      ↓
React renders with the new width
      ↓
component unmounts
      ↓
cleanup runs
      ↓
resize listener is removed


TIME COMPLEXITY: O(1) per resize event

Each resize event performs a constant-time state update and
renders a fixed amount of JSX.

SPACE COMPLEXITY: O(1)

The component stores one numeric state value and one event
listener reference, so the memory usage remains constant.
*/
