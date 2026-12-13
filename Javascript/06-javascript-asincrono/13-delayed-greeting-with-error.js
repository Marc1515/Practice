/*
Exercise 13 - delayedGreetingWithError

Create a function called delayedGreetingWithError that receives:

- a name

The function must return a Promise.

Inside the Promise:

1. Wait 1 second using setTimeout.

2. If name is empty:
   - reject the Promise with:
     "Name is required"

3. Otherwise:
   - resolve the Promise with:
     "Hello, [name]!"

Outside the function:

- Call delayedGreetingWithError("Marc")
- Use .then() to handle the successful result
- Use .catch() to handle the error

Do not use async/await yet.

Use:

- new Promise(...)
- resolve(...)
- reject(...)
- .then(...)
- .catch(...)
*/

function delayedGreetingWithError(name) {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!name) {
        return reject("Name is required");
      }
      resolve("Hello " + name + "!");
    }, 1000);
  });
  return promise;
}

console.log("Start");

delayedGreetingWithError("Marc")
  .then((message) => {
    console.log("SUCCESS:", message);
  })
  .catch((error) => {
    console.log("ERROR:", error);
  });

console.log("End");

/*
  Expected result:
  
  Start
  End
  
  After approximately 1 second:
  
  SUCCESS: Hello, Marc!
  
  
  If you test:
  
  delayedGreetingWithError("")
  
  Expected result:
  
  ERROR: Name is required
  */

/*
Explanation:

The delayedGreetingWithError function receives a name and returns a Promise.

The Promise receives two functions:

- resolve
- reject

resolve is used when the asynchronous operation finishes successfully.

reject is used when the operation fails.

Inside setTimeout, the function waits approximately 1 second before
checking the value of name.

If name is empty:

if (!name)

the Promise is rejected:

reject("Name is required");

The return statement stops the current function immediately, so the code
does not continue to resolve().

When a Promise is rejected, the value passed to reject becomes available
inside .catch():

reject("Name is required");

↓

.catch((error) => {
  console.log(error);
});

If name is valid, the Promise is resolved with:

resolve("Hello " + name + "!");

The resolved value becomes available inside .then():

resolve(message);

↓

.then((message) => {
  console.log(message);
});

A Promise can only settle once.

Its state can change from:

pending -> fulfilled

or:

pending -> rejected

Once fulfilled or rejected, its state cannot change again.

The execution flow is:

1. "Start" is printed.
2. The Promise is created and returned.
3. setTimeout schedules the asynchronous operation.
4. "End" is printed.
5. After approximately 1 second:
   - resolve() is called if the name is valid.
   - reject() is called if the name is invalid.
6. .then() handles the successful result.
7. .catch() handles the error.

Time Complexity: O(1)
The function performs a constant number of operations.

Space Complexity: O(1)
Only a constant amount of additional memory is used.
*/
