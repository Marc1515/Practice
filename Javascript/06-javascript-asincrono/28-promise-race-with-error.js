/*
Exercise 28 - promiseRaceWithError

Create two functions:

1. getServerPromise
2. getTimeoutPromise


-----------------------------------
getServerPromise
-----------------------------------

It must return a Promise.

After 2 seconds, resolve with:

"Server response received"


-----------------------------------
getTimeoutPromise
-----------------------------------

It must return a Promise.

After 1 second, reject with:

"Request timeout"


-----------------------------------
loadData
-----------------------------------

Create an async function called loadData.

Inside the function:

1. Use try/catch.

2. Use Promise.race() with:

   - getServerPromise()
   - getTimeoutPromise()

3. Use await to wait for the first Promise
   that settles.

4. If Promise.race() resolves:
   - print:
     "SUCCESS:" followed by the result

5. If Promise.race() rejects:
   - catch the error
   - print:
     "ERROR:" followed by the error


Important:

- Use async/await
- Use Promise.race()
- Use try/catch
- Do NOT use .then()
- Do NOT use .catch()
*/

function getServerPromise() {
  const serverPromise = new Promise((resolve) => {
    setTimeout(() => {
      resolve("Server response received");
    }, 2000);
  });

  return serverPromise;
}

function getTimeoutPromise() {
  const timeoutPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      reject("Request timeout");
    }, 1000);
  });

  return timeoutPromise;
}

async function loadData() {
  try {
    const result = await Promise.race([
      getServerPromise(),
      getTimeoutPromise(),
    ]);

    console.log("SUCCESS:", result);
  } catch (error) {
    console.log("ERROR: ", error);
  }
}

console.log("Requesting data...");

loadData();

console.log("Waiting...");

/*
  Expected result:
  
  Requesting data...
  Waiting...
  
  After approximately 1 second:
  
  ERROR: Request timeout
  
  
  Important:
  
  getServerPromise still finishes after approximately 2 seconds,
  but Promise.race() has already settled because getTimeoutPromise
  rejected first.
  */
