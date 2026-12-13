/*
Exercise 31 - fetchUser

Create an async function called fetchUser that receives:

- a user id

Use this API:

https://jsonplaceholder.typicode.com/users/{id}


Inside fetchUser:

1. Use try/catch.

2. Use fetch() with the received user id.

3. Store the response in:

   response

4. Check response.ok.

   If response.ok is false:

   throw a new Error with:

   "User not found"

5. Convert the response to JSON using:

   response.json()

6. Store the result in:

   user

7. Create a NEW object containing only:

{
  id,
  name,
  email,
  city
}

The city is inside:

user.address.city

8. Print:

"USER:" followed by the new object.

9. Inside catch print:

"ERROR:" followed by error.message


Important:

- Use async/await
- Use fetch()
- Use response.ok
- Use response.json()
- Use try/catch
- Do NOT use .then()
- Do NOT use .catch()
*/

async function fetchUser(userId) {
  try {
    const url = `https://jsonplaceholder.typicode.com/users/${userId}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("User not found");
    }

    const user = await response.json();

    const userData = {
      id: user.id,
      name: user.name,
      email: user.email,
      city: user.address.city,
    };

    console.log("USER: ", userData);
  } catch (error) {
    console.log("ERROR: ", error.message);
  }
}

fetchUser(1);

/*
  Expected result:
  
  USER: {
    id: 1,
    name: "Leanne Graham",
    email: "Sincere@april.biz",
    city: "Gwenborough"
  }
  */

/*
Explanation:

The fetchUser function receives a userId and uses it to build
a dynamic URL with a template literal.

The template literal:

`https://jsonplaceholder.typicode.com/users/${userId}`

inserts the userId directly into the URL.

fetch(url) sends an HTTP request and returns a Promise.

await pauses the execution of fetchUser until the HTTP response
is received:

const response = await fetch(url);

Then response.ok is checked.

If response.ok is false, an Error is thrown:

throw new Error("User not found");

throw immediately stops the try block and sends execution to catch.

If the response is successful, response.json() is used to convert
the JSON response body into a JavaScript object:

const user = await response.json();

response.json() also returns a Promise, which is why await is used again.

Then a new userData object is created containing only the properties
needed by the application:

- id
- name
- email
- city

The city is obtained from the nested property:

user.address.city

If any error occurs inside the try block, catch receives the Error
and prints error.message.

Time Complexity: O(1)

For this exercise, a single user is requested and a fixed number of
properties are accessed.

Space Complexity: O(1)

Only a fixed number of objects and variables are created.
*/
