/*
Exercise 40 - reusable API request helper

Create two async functions:

1. requestJson(url, options)
2. createPost(userId, title, body)


-----------------------------------
FUNCTION 1: requestJson
-----------------------------------

requestJson receives:

- url
- options

Inside the function:

1. Use fetch() with both arguments:

   fetch(url, options)

2. Store the response in:

   response

3. If response.ok is false:

   throw a new Error with:

   "Request failed"

4. Convert the response to JSON.

5. Return the parsed data.

Important:

- requestJson must NOT use try/catch.
- Let errors propagate to the function that calls it.


-----------------------------------
FUNCTION 2: createPost
-----------------------------------

createPost receives:

- userId
- title
- body

Use this API:

https://jsonplaceholder.typicode.com/posts


Inside the function:

1. Use try/catch.

2. Create a new object called newPost:

{
  userId,
  title,
  body
}

3. Create an object called options containing:

{
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(newPost)
}

4. Call requestJson() using:

- the API URL
- options

5. Store the returned value in:

createdPost

6. Create a new object called result containing:

{
  id,
  userId,
  title
}

Use the values returned by the API.

7. Print:

"POST CREATED:" followed by result.


In the catch block print:

"ERROR:" followed by error.message


Important:

- Use async/await
- Use requestJson()
- Pass options to requestJson()
- requestJson() must return the parsed JSON
- requestJson() must NOT use try/catch
- Use JSON.stringify()
- Do NOT call fetch() directly inside createPost()
- Do NOT use .then()
- Do NOT use .catch()
*/

async function requestJson(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error("Request failed");
  }

  const data = await response.json();

  return data;
}

async function createPost(userId, title, body) {
  try {
    const postsURL = `https://jsonplaceholder.typicode.com/posts`;

    const newPost = {
      userId,
      title,
      body,
    };

    const options = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPost),
    };

    const createdPost = await requestJson(postsURL, options);

    const result = {
      id: createdPost.id,
      userId: createdPost.userId,
      title: createdPost.title,
    };

    console.log("POST CREATED: ", result);
  } catch (error) {
    console.log("ERROR: ", error.message);
  }
}

createPost(
  1,
  "Reusable fetch helper",
  "Now my helper can also send POST requests.",
);

/*
  Expected result:
  
  POST CREATED: {
    id: 101,
    userId: 1,
    title: "Reusable fetch helper"
  }
  */

/*
Explanation:

The requestJson function is a reusable HTTP helper.

It receives:

- url
- options

The options object is passed directly to fetch():

const response = await fetch(url, options);

This allows the same helper to work with different HTTP methods,
such as:

- GET
- POST
- PUT
- PATCH
- DELETE

If the HTTP response is unsuccessful, an Error is thrown:

throw new Error("Request failed");

Because requestJson does not use try/catch, the error is propagated
to the function that called it.

If the request succeeds, response.json() converts the JSON response
into a JavaScript value and returns it.


The createPost function handles the specific logic for creating a post.

First, it creates the newPost object:

{
  userId,
  title,
  body
}

Then it creates the fetch configuration inside the options object:

{
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(newPost)
}

JSON.stringify() converts the JavaScript object into JSON so it can
be sent in the HTTP request body.

Instead of calling fetch() directly, createPost calls:

requestJson(postsURL, options)

The returned data is stored in createdPost.

Then a new result object is created containing only:

- id
- userId
- title

Finally, the result is printed.

If requestJson throws an Error, it propagates back to createPost
and is handled by its catch block.

This pattern separates:

requestJson()
→ generic HTTP logic

createPost()
→ application-specific logic

This makes the code easier to reuse and maintain.

Time Complexity: O(n)

JSON.stringify() and response.json() process data whose cost depends
on the size of the request and response.

Space Complexity: O(n)

The serialized request body and parsed response require memory
proportional to the amount of data being processed.
*/
