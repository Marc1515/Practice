/*
Exercise 33 - createPostWithFetch

Create an async function called createPost that receives:

- a user id
- a title
- a body

Use this API:

https://jsonplaceholder.typicode.com/posts


Inside the function:

1. Use try/catch.

2. Create a new object called newPost containing:

{
  userId,
  title,
  body
}

3. Use fetch() to send a POST request.

The fetch request must use:

- method: "POST"

- header:
  "Content-Type": "application/json"

- body:
  JSON.stringify(newPost)

4. Store the HTTP response in:

response

5. If response.ok is false:

   throw a new Error with:

   "Failed to create post"

6. Convert the response to JSON using:

   response.json()

7. Store the result in:

createdPost

8. Print:

"POST CREATED:" followed by createdPost.


Important:

- Use async/await
- Use fetch()
- Use method: "POST"
- Use headers
- Use JSON.stringify()
- Use response.ok
- Use response.json()
- Use try/catch
- Do NOT use .then()
- Do NOT use .catch()
*/

async function createPost(userId, title, body) {
  try {
    const url = "https://jsonplaceholder.typicode.com/posts";

    const data = {
      userId,
      title,
      body,
    };

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Failed to create post");
    }

    const createdPost = await response.json();

    console.log("POST CREATED: ", createdPost);
  } catch (error) {
    console.log("ERROR: ", error.message);
  }
}

createPost(
  1,
  "Learning async JavaScript",
  "Today I learned how to send data using fetch.",
);

/*
  Expected result:
  
  POST CREATED: {
    userId: 1,
    title: "Learning async JavaScript",
    body: "Today I learned how to send data using fetch.",
    id: 101
  }
  
  Note:
  
  JSONPlaceholder simulates the creation of the post.
  It returns the created object with a generated id,
  but it does not permanently save it.
  */

/*
Explanation:

The createPost function receives:

- userId
- title
- body

It creates a JavaScript object containing the data that will be sent
to the API.

The fetch() function is called with a second argument containing
the HTTP request configuration.

The method is:

POST

This indicates that data is being sent to create a new resource.

The header:

"Content-Type": "application/json"

tells the server that the request body contains JSON data.

JSON.stringify(data) converts the JavaScript object into a JSON string
that can be sent inside the HTTP request body.

The request is sent with:

const response = await fetch(url, options);

If the HTTP response is unsuccessful, an Error is thrown and execution
jumps to the catch block.

If the response is successful, response.json() converts the JSON
response body back into a JavaScript object.

The created post is then printed.

Time Complexity: O(n)

JSON.stringify() processes the data being sent, so its cost depends
on the size of the object.

Space Complexity: O(n)

The serialized JSON string and parsed response require memory
proportional to the amount of data.
*/
