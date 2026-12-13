export {};

/*
Exercise 2 — Promise with Error Handling

Create a function that returns a typed Promise.

After the specified delay:
- Resolve with a greeting if the name is valid.
- Reject with an Error if the name is empty
  or contains only whitespace.
*/

// TODO: Implement the function.
function delayedGreetingWithError(
  name: string,
  delayMs: number,
): Promise<string> {
  const greetingPromise = new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      if (name.trim() === "") {
        return reject(new Error("Name cannot be empty"));
      }

      resolve(`Hello, ${name}!`);
    }, delayMs);
  });

  return greetingPromise;
}

// TEST 1
delayedGreetingWithError("Marc", 1000)
  .then((message) => console.log(message))
  .catch((error) => console.log(error.message));

// Expected output after approximately 1 second:
// Hello, Marc!

// TEST 2
delayedGreetingWithError("", 1500)
  .then((message) => console.log(message))
  .catch((error) => console.log(error.message));

// Expected output after approximately 1.5 seconds:
// Name cannot be empty

// TEST 3
delayedGreetingWithError("   ", 2000)
  .then((message) => console.log(message))
  .catch((error) => console.log(error.message));

// Expected output after approximately 2 seconds:
// Name cannot be empty

/*
Explanation:
This function receives a name and a delay in milliseconds
and returns a Promise<string>.

The Promise uses setTimeout to simulate an asynchronous
operation.

After the specified delay, trim() checks whether the
name is empty or contains only whitespace.

If the name is invalid, reject() rejects the Promise
with an Error object. The return statement prevents
the callback from continuing to execute.

Otherwise, resolve() fulfills the Promise with a
greeting message containing the provided name.

Promise<string> specifies the type of the resolved
value, but does not specify the type of the rejection.

Time Complexity: O(n)
- trim() examines the name, taking O(n) time.
- Creating the greeting string also takes O(n).
- The timer's waiting time is not CPU processing time.
- Total computational complexity is O(n), where
  n is the length of the name.

Space Complexity: O(n)
- trim() may create a new string of up to n characters.
- The greeting string requires O(n) space.
- The Promise, timer and callback require O(1)
  additional space.
*/
