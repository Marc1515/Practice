/*
Exercise 34 - updatePostWithPatch

Create an async function called updatePostTitle that receives:

- a post id
- a new title

Use this API:

https://jsonplaceholder.typicode.com/posts/{postId}


Inside the function:

1. Use try/catch.

2. Create the URL using a template literal.

3. Create an object called updatedData containing:

{
  title: newTitle
}

4. Use fetch() to send a PATCH request.

The request must use:

- method: "PATCH"

- header:
  "Content-Type": "application/json"

- body:
  JSON.stringify(updatedData)

5. Store the HTTP response in:

response

6. If response.ok is false:

   throw a new Error with:

   "Failed to update post"

7. Convert the response to JSON.

8. Store the result in:

updatedPost

9. Print:

"POST UPDATED:" followed by updatedPost.


Important:

- Use async/await
- Use fetch()
- Use PATCH
- Use a template literal
- Use headers
- Use JSON.stringify()
- Use response.ok
- Use response.json()
- Use try/catch
- Do NOT use .then()
- Do NOT use .catch()
*/

async function updatePostTitle(postId, newTitle) {
  try {
    const url = `https://jsonplaceholder.typicode.com/posts/${postId}`;
    const updatedData = {
      title: newTitle,
    };

    const response = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });

    if (!response.ok) {
      throw new Error("Failed to update post");
    }

    const updatedPost = await response.json();

    console.log("POST UPDATED: ", updatedPost);
  } catch (error) {
    console.log("ERROR: ", error.message);
  }
}

updatePostTitle(1, "JavaScript async is getting easier");

/*
  Expected result:
  
  POST UPDATED: {
    userId: 1,
    id: 1,
    title: "JavaScript async is getting easier",
    body: "..."
  }
  
  Note:
  
  JSONPlaceholder simulates the update.
  The real resource is not permanently modified.
  */

/*
Explanation:

The updatePostTitle function receives:

- postId
- newTitle

A dynamic URL is created using a template literal:

`https://jsonplaceholder.typicode.com/posts/${postId}`

Then a new object is created containing only the field that needs
to be updated:

{
  title: newTitle
}

The fetch() function sends a PATCH request.

PATCH is used when we want to update only part of an existing resource.

The request includes:

method: "PATCH"

The Content-Type header tells the server that the request body
contains JSON.

JSON.stringify(updatedData) converts the JavaScript object into
a JSON string before sending it.

After receiving the response, response.ok is checked.

If the request was unsuccessful, an Error is thrown and execution
jumps to the catch block.

If the request was successful, response.json() converts the JSON
response into a JavaScript object.

The updated post is then printed.

Time Complexity: O(n)

JSON.stringify() and response.json() depend on the amount of data
being serialized and parsed.

Space Complexity: O(n)

The serialized request body and parsed response require memory
proportional to the amount of data.
*/
