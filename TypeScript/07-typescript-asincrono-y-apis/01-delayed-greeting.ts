export {};

/*
Exercise 1 — Typed Promise

Create a function that receives a name and a delay
in milliseconds.

The function must return a typed Promise that
resolves with a greeting after the specified delay.
*/

// TODO: Define the function with its parameter
// types and the correct return type.

function delayedGreeting(name: string, delay: number): Promise<string> {
  const greetingPromise = new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve(`Hello ${name}!`);
    }, delay);
  });

  return greetingPromise;
}

// TEST 1
delayedGreeting("Marc", 1000).then((message) => {
  console.log(message);
});

// Expected output after approximately 1 second:
// Hello, Marc!

// TEST 2
delayedGreeting("Alex", 2000).then((message) => {
  console.log(message);
});

// Expected output after approximately 2 seconds:
// Hello, Alex!

/*
Explanation:
This function receives a name and a delay in milliseconds
and returns a Promise that resolves with a greeting.

Promise<string> specifies that the resolved value
must be a string.

setTimeout schedules a callback that resolves the
Promise with the greeting after the specified delay.

The function returns the Promise immediately without
blocking execution while waiting for the timeout.

Time Complexity: O(n)
- Creating the greeting string takes O(n), where n
  is the length of the name.
- The asynchronous waiting time depends on delay,
  but does not represent CPU processing time.

Space Complexity: O(n)
- The greeting string requires O(n) space.
- The Promise and its callback use O(1) additional
  space, excluding the generated string.
*/
