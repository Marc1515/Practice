/*
Exercise 24 - parallelUserData

Create two functions:

1. getProfilePromise
2. getSettingsPromise


-----------------------------------
getProfilePromise
-----------------------------------

Receives:

- a user id

The function must return a Promise.

After 1 second, resolve with:

{
  id: userId,
  name: "Marc"
}


-----------------------------------
getSettingsPromise
-----------------------------------

Receives:

- a user id

The function must return a Promise.

After 1 second, resolve with:

{
  userId: userId,
  theme: "dark",
  language: "en"
}


-----------------------------------
loadUserData
-----------------------------------

Create an async function called loadUserData that receives:

- userId

Important:

The profile and settings do NOT depend on each other.

Inside loadUserData:

1. Use try/catch.

2. Start BOTH Promises at the same time.

3. Use Promise.all() to wait for both Promises.

4. Store the results in:

- profile
- settings

5. Create a new object:

{
  profile,
  settings
}

6. Print:

"USER DATA:" followed by the final object.


Important:

- Use async/await.
- Use Promise.all().
- Do NOT await the two Promises separately.
- Both operations should run in parallel.
*/

function getProfilePromise(userId) {
  const userPromise = new Promise((resolve) => {
    setTimeout(() => {
      const user = {
        id: userId,
        name: "Marc",
      };
      resolve(user);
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
        language: "en",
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
      profile: {
        id: profile.id,
        name: profile.name,
      },
      settings: {
        userId: settings.userId,
        theme: settings.theme,
        language: settings.language,
      },
    };

    console.log("USER DATA: ", userData);
  } catch (error) {
    console.log(error);
  }
}

console.log("Loading user data...");

loadUserData(1);

console.log("Waiting...");

/*
  Expected result:
  
  Loading user data...
  Waiting...
  
  After approximately 1 second:
  
  USER DATA: {
    profile: {
      id: 1,
      name: "Marc"
    },
    settings: {
      userId: 1,
      theme: "dark",
      language: "en"
    }
  }
  
  
  Important:
  
  Both Promises take approximately 1 second.
  
  Because they run in parallel with Promise.all(),
  the total waiting time should be approximately 1 second,
  not approximately 2 seconds.
  */

/*
Explanation:

The getProfilePromise function returns a Promise that resolves after
approximately 1 second with the user's profile.

The getSettingsPromise function also returns a Promise that resolves
after approximately 1 second with the user's settings.

Inside loadUserData, both Promises are passed directly to Promise.all():

const results = await Promise.all([
  getProfilePromise(userId),
  getSettingsPromise(userId),
]);

Because neither operation depends on the other, both can run in parallel.

Promise.all() waits until all Promises have resolved.

The resulting array keeps the same order as the Promises passed to it:

results[0] -> profile
results[1] -> settings

Then a new userData object is created using both results.

If any Promise inside Promise.all() rejects, Promise.all() also rejects
and execution jumps to the catch block.

Time Complexity: O(1)

Both asynchronous operations perform a constant amount of work.

Space Complexity: O(1)

Only a fixed number of objects are created.
*/
