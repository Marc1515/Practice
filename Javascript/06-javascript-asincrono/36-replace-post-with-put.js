/*
Exercise 36 - replacePostWithPut

Create an async function called replacePost that receives:

- a post id
- a user id
- a title
- a body

Use this API:

https://jsonplaceholder.typicode.com/posts/{postId}


Inside the function:

1. Use try/catch.

2. Create the URL using a template literal.

3. Create a new object called updatedPost containing:

{
  id: postId,
  userId,
  title,
  body
}

4. Use fetch() to send a PUT request.

The request must use:

- method: "PUT"

- header:
  "Content-Type": "application/json"

- body:
  JSON.stringify(updatedPost)

5. Store the response in:

response

6. If response.ok is false:

   throw a new Error with:

   "Failed to replace post"

7. Convert the response to JSON.

8. Store the result in:

result

9. Print:

"POST REPLACED:" followed by result.


Important:

- Use async/await
- Use fetch()
- Use PUT
- Use a template literal
- Use JSON.stringify()
- Use response.ok
- Use response.json()
- Use try/catch
- Do NOT use .then()
- Do NOT use .catch()
*/

async function replacePost(postId, userId, title, body) {
  try {
    const url = `https://jsonplaceholder.typicode.com/posts/${postId}`;

    const updatedPost = {
      id: postId,
      userId,
      title,
      body,
    };

    const response = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedPost),
    });

    if (!response.ok) {
      throw new Error("Failed to replace post");
    }

    const result = await response.json();

    console.log("POST REPLACED: ", result);
  } catch (error) {
    console.log("ERROR: ", error.message);
  }
}

replacePost(
  1,
  1,
  "New complete post",
  "This post has been completely replaced.",
);

/*
  Expected result:
  
  POST REPLACED: {
    id: 1,
    userId: 1,
    title: "New complete post",
    body: "This post has been completely replaced."
  }
  */

/*
Explanation:

The replacePost function receives:

- postId
- userId
- title
- body

A dynamic URL is created using the postId.

Then a complete updatedPost object is created:

{
  id: postId,
  userId,
  title,
  body
}

The fetch() function sends a PUT request.

PUT is generally used to replace an existing resource with a complete
new representation of that resource.

The request includes:

method: "PUT"

The Content-Type header tells the server that JSON data is being sent.

JSON.stringify(updatedPost) converts the JavaScript object into a JSON
string so it can be sent in the HTTP request body.

The function waits for the response using await.

If response.ok is false, an Error is thrown:

throw new Error("Failed to replace post");

This immediately stops the try block and sends execution to catch.

If the request succeeds, response.json() converts the JSON response
back into a JavaScript object.

The result is then printed.

Difference between PATCH and PUT:

PATCH:
Updates only specific properties of a resource.

Example:
{
  title: "New title"
}

PUT:
Sends a complete representation of the resource.

Example:
{
  id,
  userId,
  title,
  body
}

Time Complexity: O(n)

JSON.stringify() and response.json() process data whose size depends
on the amount of information being sent and received.

Space Complexity: O(n)

The serialized request body and parsed response require memory
proportional to the size of the data.
*/
