/*
Exercise 20 - firstAsyncAwait

You already have a function called delayedNumberPromise.

It receives a number and returns a Promise.

After 1 second, the Promise resolves with that number multiplied by 2.


Your task:

Create an async function called calculateDouble that receives:

- a number

Inside calculateDouble:

1. Call delayedNumberPromise(number).

2. Use await to wait for the Promise result.

3. Store the resolved value in a variable called result.

4. Print:

   "RESULT:" followed by result.


Important:

- Do NOT use .then()
- Do NOT use .catch()
- Use async
- Use await
*/

function delayedNumberPromise(number) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(number * 2);
    }, 1000);
  });
}

async function calculateDouble(number) {
  const result = await delayedNumberPromise(number);

  console.log("RESULT: ", result);
}

console.log("Start");

calculateDouble(5);

console.log("End");

/*
  Expected result:
  
  Start
  End
  
  After approximately 1 second:
  
  RESULT: 10
  */

/*
Explanation:

The delayedNumberPromise function receives a number and returns a Promise.

Inside the Promise, setTimeout waits approximately 1 second.

After the delay, the Promise is resolved with:

number * 2

The calculateDouble function is declared with async:

async function calculateDouble(number)

Using async allows us to use await inside the function.

The await keyword pauses the execution of calculateDouble until
delayedNumberPromise finishes.

const result = await delayedNumberPromise(number);

If delayedNumberPromise resolves with 10, then result becomes 10.

This allows us to work with the resolved value directly without using .then().

The rest of JavaScript does not stop while await is waiting.

Because of that, the execution order is:

1. "Start" is printed.
2. calculateDouble(5) starts.
3. await waits for the Promise.
4. "End" is printed.
5. After approximately 1 second, the Promise resolves.
6. result receives 10.
7. "RESULT: 10" is printed.

Time Complexity: O(1)
The function performs a constant number of operations.

Space Complexity: O(1)
Only a constant amount of additional memory is used.
*/
