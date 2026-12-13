import { useEffect, useState } from "react";

function TimerTracker() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return <div>Seconds: {seconds}</div>;
}

export default TimerTracker;

/*
EXPLANATION

This exercise practices the useEffect cleanup pattern by creating
and removing an interval.

1. We create a seconds state with an initial value of 0:

   const [seconds, setSeconds] = useState(0);

2. We use useEffect to create an interval with setInterval().

3. The interval executes every 1000 milliseconds and increments
   the seconds state.

4. We use the functional form of setState:

   setSeconds((prev) => prev + 1);

   This gives us the latest previous value without needing seconds
   inside the dependency array.

5. The dependency array is empty:

   []

   This means the effect is created when the component mounts
   instead of being recreated after every state update.

6. setInterval() returns an identifier that we store in:

   const interval = setInterval(...);

7. useEffect returns a cleanup function:

   return () => clearInterval(interval);

8. React executes the cleanup when the component is unmounted.

   This prevents the interval from continuing to run after the
   component no longer exists.

FLOW

Component mounts
      ↓
useEffect runs
      ↓
setInterval is created
      ↓
every second
      ↓
setSeconds((prev) => prev + 1)
      ↓
React renders with the new value
      ↓
interval continues running
      ↓
component unmounts
      ↓
cleanup runs
      ↓
clearInterval(interval)


TIME COMPLEXITY: O(1) per interval tick

Each interval execution performs a constant-time state update
and renders a fixed amount of JSX.

Over t seconds, the interval executes approximately t times,
so the total work over time is O(t).


SPACE COMPLEXITY: O(1)

The component stores one numeric state value and one interval
identifier, so the amount of memory used remains constant.
*/
