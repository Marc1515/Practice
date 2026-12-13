/*
Exercise 35 - deletePost

Create an async function called deletePost that receives:

- a post id

Use this API:

https://jsonplaceholder.typicode.com/posts/{postId}


Inside the function:

1. Use try/catch.

2. Create the URL using a template literal.

3. Use fetch() to send a DELETE request.

4. Store the HTTP response in:

   response

5. If response.ok is false:

   throw a new Error with:

   "Failed to delete post"

6. If the request is successful:

   print:

   "POST DELETED:" followed by postId


Important:

- Use async/await
- Use fetch()
- Use method: "DELETE"
- Use a template literal
- Use response.ok
- Use try/catch
- Do NOT use .then()
- Do NOT use .catch()

Important:
For this exercise you do NOT need response.json().
*/

async function deletePost(postId) {
  const url = `https://jsonplaceholder.typicode.com/posts/${postId}`;

  try {
    const response = await fetch(url, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete post");
    }

    console.log("POST DELETED:", postId);
  } catch (error) {
    console.log("ERROR: ", error.message);
  }
}

deletePost(1);

/*
  Expected result:
  
  POST DELETED: 1
  
  Note:
  
  JSONPlaceholder simulates the deletion.
  The resource is not permanently deleted.
  */

/*
Explanation:

The deletePost function receives a postId.

A dynamic URL is created using the post id.

Inside the try block, fetch() sends an HTTP DELETE request:

method: "DELETE"

Because no request body is being sent, a Content-Type header is not required.

The function waits for the HTTP response using await:

const response = await fetch(...);

Then response.ok is checked.

If the request was unsuccessful:

if (!response.ok)

an Error is thrown:

throw new Error("Failed to delete post");

This stops the try block immediately and sends execution to catch.

If the request succeeds, the deleted post id is printed:

console.log("POST DELETED:", postId);

The catch block handles both:

- network errors
- errors manually thrown inside the try block

response.json() is not needed because this exercise only needs to know
whether the deletion was successful.

Time Complexity: O(1)

The function performs a fixed number of operations.

Space Complexity: O(1)

Only a fixed number of variables are created.
*/
