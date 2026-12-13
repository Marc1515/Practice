/*
Exercise 25 - promiseAllWithError

Create two functions:

1. getProfilePromise
2. getSettingsPromise


-----------------------------------
getProfilePromise
-----------------------------------

Receives:

- a user id

After 1 second:

- If userId <= 0:
  reject with:
  "Invalid user id"

- Otherwise:
  resolve with:

{
  id: userId,
  name: "Marc"
}


-----------------------------------
getSettingsPromise
-----------------------------------

Receives:

- a user id

After 1 second:

- resolve with:

{
  userId,
  theme: "dark"
}


-----------------------------------
loadUserData
-----------------------------------

Create an async function called loadUserData that receives:

- userId

Inside the function:

1. Use try/catch.

2. Use Promise.all() to execute both Promises in parallel.

3. Use array destructuring to store the results in:

- profile
- settings

4. Create a new object:

{
  profile,
  settings
}

5. Print:

"USER DATA:" followed by the final object.

6. If any Promise rejects:
   - catch the error
   - print:
     "ERROR:" followed by the error


Important:

- Use async/await
- Use Promise.all()
- Use destructuring
- Do NOT use .then()
- Do NOT use .catch()
*/

function getProfilePromise(userId) {
  const userPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId < 1) {
        return reject("Invalid user id");
      }

      const profile = {
        id: userId,
        name: "Marc",
      };

      resolve(profile);
    }, 1000);
  });

  return userPromise;
}

function getSettingsPromise(userId) {
  const settingsPromise = new Promise((resolve) => {
    setTimeout(() => {
      const settings = {
        userId: userId,
        theme: "dark",
      };

      resolve(settings);
    }, 1000);
  });

  return settingsPromise;
}

async function loadUserData(userId) {
  try {
    const [profile, settings] = await Promise.all([
      getProfilePromise(userId),
      getSettingsPromise(userId),
    ]);

    const userData = {
      profile,
      settings,
    };

    console.log("USER DATA: ", userData);
  } catch (error) {
    console.log("ERROR: ", error);
  }
}

loadUserData(1);

/*
  Expected result:
  
  After approximately 1 second:
  
  USER DATA: {
    profile: {
      id: 1,
      name: "Marc"
    },
    settings: {
      userId: 1,
      theme: "dark"
    }
  }
  
  
  If you test:
  
  loadUserData(-1);
  
  Expected result:
  
  ERROR: Invalid user id
  */

/*
Explanation:

The getProfilePromise function receives a userId and returns a Promise.

After approximately 1 second, it checks whether the userId is valid.

If userId is less than 1, the Promise is rejected with:

"Invalid user id"

Otherwise, it resolves with a profile object.


The getSettingsPromise function also returns a Promise.

After approximately 1 second, it resolves with a settings object.


Inside loadUserData, both Promises are executed in parallel using Promise.all():

const [profile, settings] = await Promise.all([
  getProfilePromise(userId),
  getSettingsPromise(userId),
]);

Promise.all waits until all Promises are successfully resolved.

Array destructuring is used to store the results directly in:

profile
settings

If all Promises resolve, a new userData object is created and printed.

If any Promise inside Promise.all rejects, Promise.all also rejects.

When that happens, await throws the rejected value and execution jumps
directly to the catch block.

This means a single catch can handle errors from any Promise inside
Promise.all.

Time Complexity: O(1)

Both asynchronous operations perform a constant number of operations
and run in parallel.

Space Complexity: O(1)

Only a fixed number of objects are created.
*/
