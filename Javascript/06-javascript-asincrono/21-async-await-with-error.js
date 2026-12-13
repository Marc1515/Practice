/*
Exercise 21 - asyncAwaitWithError

Create a function called checkAgePromise that receives:

- an age

The function must return a Promise.

Inside the Promise:

1. Wait 1 second using setTimeout.

2. If age is less than 18:
   - reject with:
     "Access denied"

3. Otherwise:
   - resolve with:
     "Access granted"


Then create an async function called verifyAge that receives:

- an age

Inside verifyAge:

1. Use try/catch.

2. Inside try:
   - use await with checkAgePromise(age)
   - store the resolved value in a variable called result
   - print:
     "SUCCESS:" followed by result

3. Inside catch:
   - receive the error
   - print:
     "ERROR:" followed by error


Important:

- Do NOT use .then()
- Do NOT use .catch() outside
- Use async
- Use await
- Use try/catch
*/

function checkAgePromise(age) {
  const checkPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (age < 18) {
        reject("Access denied");
      } else {
        resolve("Access granted");
      }
    }, 1000);
  });

  return checkPromise;
}

async function verifyAge(age) {
  try {
    const result = await checkAgePromise(age);
    console.log("SUCCESS: ", result);
  } catch (error) {
    console.log("ERROR: ", error);
  }
}

console.log("Checking age...");

verifyAge(20);

console.log("Waiting...");

/*
  Expected result with age 20:
  
  Checking age...
  Waiting...
  
  After approximately 1 second:
  
  SUCCESS: Access granted
  
  
  If you test:
  
  verifyAge(16);
  
  Expected result:
  
  ERROR: Access denied
  */

/*
Explanation:

The checkAgePromise function receives an age and returns a Promise.

Inside the Promise, setTimeout waits approximately 1 second.

If the age is less than 18, the Promise is rejected with:

reject("Access denied");

Otherwise, the Promise is resolved with:

resolve("Access granted");

The verifyAge function is declared with async, which allows us
to use await inside it.

Inside the try block:

const result = await checkAgePromise(age);

await waits for the Promise to finish.

If the Promise resolves successfully, the resolved value is stored
in result and the success message is printed.

If the Promise rejects, the execution of the try block stops immediately
and JavaScript jumps to the catch block.

The rejected value becomes the error parameter:

catch (error)

This means:

resolve(value)
-> await returns value

reject(error)
-> await throws the error
-> catch receives error

With async/await, try/catch replaces the .then() / .catch() style
for handling asynchronous success and errors.

Time Complexity: O(1)
The function performs a constant number of operations.

Space Complexity: O(1)
Only a constant amount of additional memory is used.
*/
