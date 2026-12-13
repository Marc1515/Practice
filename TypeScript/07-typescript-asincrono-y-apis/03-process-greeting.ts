export {};

// Ejercicio 3 — Async/Await + Try/Catch

// Esta función ya está implementada.
// No necesitas modificarla.

function delayedGreetingWithError(
  name: string,
  delayMs: number,
): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      if (name.trim() === "") {
        return reject(new Error("Name cannot be empty"));
      }

      resolve(`Hello, ${name}!`);
    }, delayMs);
  });
}

// TODO: Implementa processGreeting.

async function processGreeting(name: string, delayMs: number): Promise<string> {
  try {
    const response = await delayedGreetingWithError(name, delayMs);

    return response.toUpperCase();
  } catch (error) {
    if (error instanceof Error) {
      return `Error: ${error.message}`;
    }

    return "Error: Name cannot be empty";
  }
}

// TEST 1
processGreeting("Marc", 1000).then(console.log);

// Resultado esperado después de 1 segundo:
// HELLO, MARC!

// TEST 2
processGreeting("", 1500).then(console.log);

// Resultado esperado después de 1.5 segundos:
// Error: Name cannot be empty

// TEST 3
processGreeting("Alex", 2000).then(console.log);

// Resultado esperado después de 2 segundos:
// HELLO, ALEX!

/*
Explanation:
This async function receives a name and a delay
and returns a Promise<string>.

It uses await to obtain the greeting from
delayedGreetingWithError.

If the Promise resolves, toUpperCase() converts
the greeting to uppercase and returns the result.

If the Promise rejects, execution moves to the
catch block.

The instanceof Error check narrows the caught
value from unknown to Error, allowing safe
access to error.message.

If the caught value is an Error, the function
returns its message prefixed with "Error:".
Otherwise, it returns a fallback error message.

Because the function is async, all returned
strings are automatically wrapped in a Promise.

Time Complexity: O(n)
- The underlying greeting function uses trim(),
  which takes O(n) time.
- Creating and converting the greeting to
  uppercase also takes O(n).
- Total computational complexity is O(n),
  where n is the length of the name.
- The asynchronous delay is not CPU processing time.

Space Complexity: O(n)
- The underlying function and toUpperCase()
  may create strings proportional to the
  length of the name.
- The remaining variables and Promise-related
  structures use O(1) additional space.
*/
