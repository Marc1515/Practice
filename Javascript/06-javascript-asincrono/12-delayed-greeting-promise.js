/*
Exercise 12 - delayedGreetingPromise

Create a function called delayedGreetingPromise that receives:

- a name

The function must return a Promise.

Inside the Promise:

1. Wait 1 second using setTimeout.

2. After 1 second, create the message:

   "Hello, [name]!"

3. Resolve the Promise with that message.

Outside the function:

- Call delayedGreetingPromise("Marc")
- Use .then() to receive the resolved message
- Print the message inside .then()

The function delayedGreetingPromise must NOT print anything itself.

For this exercise, do NOT use async/await yet.
Use:

- new Promise(...)
- resolve(...)
- .then(...)
*/

function delayedGreetingPromise(name) {
  const promise = new Promise((resolve) => {
    setTimeout(() => {
      resolve("Hello " + name + "!");
    }, 1000);
  });
  return promise;
}

console.log("Start");

delayedGreetingPromise("Marc").then((message) => {
  console.log(message);
});

console.log("End");

/*
  Expected result:
  
  Start
  End
  
  After approximately 1 second:
  
  Hello, Marc!
  */

/*
Explanation:

The delayedGreetingPromise function receives a name and creates a Promise.

The Promise constructor receives a function with the resolve parameter:

new Promise((resolve) => {
  ...
});

resolve is a function provided by JavaScript that marks the Promise
as successfully completed.

Inside the Promise, setTimeout waits approximately 1 second.

After the delay, the Promise is resolved with:

resolve("Hello " + name + "!");

This value becomes available to .then():

delayedGreetingPromise("Marc").then((message) => {
  console.log(message);
});

The value passed to resolve becomes the value received by the
message parameter inside .then().

The function returns the Promise:

return promise;

This is necessary because delayedGreetingPromise("Marc") must return
a Promise in order to use .then().

The execution order is:

1. "Start" is printed.
2. delayedGreetingPromise creates and returns a Promise.
3. setTimeout schedules the asynchronous operation.
4. "End" is printed.
5. After approximately 1 second, resolve() completes the Promise.
6. The function passed to .then() runs.
7. "Hello Marc!" is printed.

Time Complexity: O(1)
The function performs a constant number of operations.

Space Complexity: O(1)
Only a constant amount of additional memory is used.
*/
