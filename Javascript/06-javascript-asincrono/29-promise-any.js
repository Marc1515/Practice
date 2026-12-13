/*
Exercise 29 - promiseAny

Create three functions:

1. getServerOnePromise
2. getServerTwoPromise
3. getServerThreePromise


-----------------------------------
getServerOnePromise
-----------------------------------

After 1 second:

- reject with:
  "Server 1 failed"


-----------------------------------
getServerTwoPromise
-----------------------------------

After 2 seconds:

- resolve with:
  "Server 2 response"


-----------------------------------
getServerThreePromise
-----------------------------------

After 3 seconds:

- resolve with:
  "Server 3 response"


-----------------------------------
loadFirstSuccessfulResponse
-----------------------------------

Create an async function called loadFirstSuccessfulResponse.

Inside the function:

1. Use try/catch.

2. Use Promise.any() with the three Promises.

3. Store the result in:

   response

4. Print:

   "RESPONSE:" followed by response.

5. If every Promise rejects:
   - catch the error
   - print:
     "ERROR: All servers failed"


Important:

- Use async/await
- Use Promise.any()
- Do NOT use Promise.race()
- Do NOT use .then()
- Do NOT use .catch()
*/

function getServerOnePromise() {
  const serverOnePomise = new Promise((resolve, reject) => {
    setTimeout(() => {
      reject("Server 1 failed");
    }, 1000);
  });

  return serverOnePomise;
}

function getServerTwoPromise() {
  const serverTwoPomise = new Promise((resolve) => {
    setTimeout(() => {
      resolve("Server 2 response");
    }, 2000);
  });

  return serverTwoPomise;
}

function getServerThreePromise() {
  const serverThreePomise = new Promise((resolve) => {
    setTimeout(() => {
      resolve("Server 3 response");
    }, 3000);
  });

  return serverThreePomise;
}

async function loadFirstSuccessfulResponse() {
  try {
    const result = await Promise.any([
      getServerOnePromise(),
      getServerTwoPromise(),
      getServerThreePromise(),
    ]);

    console.log("RESPONSE: ", result);
  } catch (error) {
    console.log("ERROR: All servers failed");
  }
}

console.log("Requesting servers...");

loadFirstSuccessfulResponse();

console.log("Waiting...");

/*
  Expected result:
  
  Requesting servers...
  Waiting...
  
  After approximately 2 seconds:
  
  RESPONSE: Server 2 response
  
  
  Why?
  
  Server 1 rejects after 1 second,
  but Promise.any() ignores that rejection.
  
  Server 2 resolves after 2 seconds,
  so it becomes the first successful Promise.
  
  Server 3 also resolves later, but Promise.any()
  has already finished.
  */

/*
Explanation:

The loadFirstSuccessfulResponse function uses Promise.any() with
three different Promises.

Promise.any() waits for the first Promise that resolves successfully.

Rejected Promises are ignored as long as at least one other Promise
may still resolve.

In this example:

- Server 1 rejects after 1 second.
- Server 2 resolves after 2 seconds.
- Server 3 resolves after 3 seconds.

The rejection from Server 1 is ignored.

Server 2 is the first Promise that resolves successfully, so its value
becomes the result:

"Server 2 response"

If every Promise rejects, Promise.any() also rejects.

When that happens, execution jumps to the catch block:

catch (error) {
  console.log("ERROR: All servers failed");
}

Promise.any() normally rejects with an AggregateError when all Promises fail,
but in this exercise we print a custom error message instead.

Main difference:

Promise.race()
-> first Promise to settle wins
-> resolve OR reject

Promise.any()
-> first Promise to resolve wins
-> rejects are ignored unless every Promise rejects

Time Complexity: O(1)
The exercise starts a fixed number of asynchronous operations.

Space Complexity: O(1)
Only a fixed number of Promises and values are created.
*/
