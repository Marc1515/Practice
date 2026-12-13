/*
Exercise 38 - fetchPostById

Create an async function called fetchPostById that receives:

- a postId

Use this API:

https://jsonplaceholder.typicode.com/posts/{postId}


Inside the function:

1. Use try/catch.

2. Create the URL using a template literal.

3. Use fetch() to make the request.

4. Store the response in:

response

5. If response.status is exactly 404:

   throw a new Error with:

   "Post not found"

6. After that, if response.ok is false:

   throw a new Error with:

   "Failed to load post"

7. Convert the response to JSON.

8. Store the result in:

post

9. Create a new object called result containing only:

{
  id,
  userId,
  title
}

10. Print:

"POST:" followed by result.


In the catch block print:

"ERROR:" followed by error.message


Important:

- Use async/await
- Use fetch()
- Use response.status
- Use response.ok
- Use response.json()
- Use a template literal
- Use try/catch
- Do NOT use .then()
- Do NOT use .catch()
*/

async function fetchPostById(postId) {
  try {
    const url = `https://jsonplaceholder.typicode.com/posts/${postId}`;

    const response = await fetch(url);

    if (response.status === 404) {
      throw new Error("Post not found");
    }

    if (!response.ok) {
      throw new Error("Failed to load post");
    }

    const post = await response.json();

    const result = {
      id: post.id,
      userId: post.userId,
      title: post.title,
    };

    console.log("POST: ", result);
  } catch (error) {
    console.log("ERROR: ", error.message);
  }
}

fetchPostById(1);

// After testing post 1, also try:
// fetchPostById(999999);

/*
  Expected result with postId 1:
  
  POST: {
    id: 1,
    userId: 1,
    title: "..."
  }
  
  
  Expected result with an id that does not exist:
  
  ERROR: Post not found
  */

/*
Explanation:

The fetchPostById function receives a postId.

A dynamic URL is created using a template literal.

The function sends a GET request using fetch() and waits for the
HTTP response.

First, the function checks:

response.status === 404

If the status is 404, it means that the requested resource was not
found, so a specific Error is thrown:

throw new Error("Post not found");

After that, response.ok is checked.

If response.ok is false for any other HTTP error, a more general
Error is thrown:

throw new Error("Failed to load post");

The order of these checks is important because a 404 response also
makes response.ok equal to false.

If the response is successful, response.json() converts the JSON
response into a JavaScript object.

A new result object is created containing only:

- id
- userId
- title

Finally, the result is printed.

The catch block handles both network errors and Errors manually
thrown inside the try block.

Time Complexity: O(n)

Parsing the JSON response depends on the size of the returned post data.

Space Complexity: O(n)

The parsed response requires memory proportional to the amount of
data returned by the API.
*/
