/*
Exercise 27 - promiseRace

Create two functions:

1. getFastServerPromise
2. getSlowServerPromise


-----------------------------------
getFastServerPromise
-----------------------------------

It must return a Promise.

After 1 second, resolve with:

"Fast server response"


-----------------------------------
getSlowServerPromise
-----------------------------------

It must return a Promise.

After 2 seconds, resolve with:

"Slow server response"


-----------------------------------
loadFastestResponse
-----------------------------------

Create an async function called loadFastestResponse.

Inside the function:

1. Use try/catch.

2. Use Promise.race() with:

   - getFastServerPromise()
   - getSlowServerPromise()

3. Use await to wait for the first Promise
   that finishes.

4. Store the result in:

   response

5. Print:

"RESPONSE:" followed by response.


Important:

- Use async/await.
- Use Promise.race().
- Do NOT use Promise.all().
- Do NOT use .then().
*/

function getFastServerPromise() {
  const fastServerPromise = new Promise((resolve) => {
    setTimeout(() => {
      resolve("Fast server response");
    }, 1000);
  });

  return fastServerPromise;
}

function getSlowServerPromise() {
  const slowServerPromise = new Promise((resolve) => {
    setTimeout(() => {
      resolve("Slow server response");
    }, 2000);
  });

  return slowServerPromise;
}

async function loadFastestResponse() {
  const result = await Promise.race([
    getFastServerPromise(),
    getSlowServerPromise(),
  ]);

  console.log("RESPONSE: ", result);
}

console.log("Requesting...");

loadFastestResponse();

console.log("Waiting...");

/*
  Expected result:
  
  Requesting...
  Waiting...
  
  After approximately 1 second:
  
  RESPONSE: Fast server response
  */

/*
Explanation:

The getFastServerPromise function returns a Promise that resolves
after approximately 1 second with:

"Fast server response"

The getSlowServerPromise function returns another Promise that resolves
after approximately 2 seconds with:

"Slow server response"

Inside loadFastestResponse, Promise.race() receives both Promises:

const result = await Promise.race([
  getFastServerPromise(),
  getSlowServerPromise(),
]);

Both Promises start at approximately the same time.

Promise.race() settles as soon as the first Promise settles.

Since getFastServerPromise resolves after 1 second, it finishes before
getSlowServerPromise.

Therefore, result becomes:

"Fast server response"

The slower Promise still continues running in the background, but its
result is ignored by Promise.race() because the race has already finished.

Important:

Promise.race() does not only care about the first Promise that resolves.

It reacts to the first Promise that settles, which means:

- first resolve -> Promise.race resolves
- first reject  -> Promise.race rejects

Time Complexity: O(1)

The exercise performs a fixed number of asynchronous operations.

Space Complexity: O(1)

Only a fixed number of Promises and values are created.
*/
