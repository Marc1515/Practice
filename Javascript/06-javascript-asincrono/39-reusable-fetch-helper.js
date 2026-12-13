/*
Exercise 39 - reusable fetch helper

Create two async functions:

1. fetchJson(url)
2. fetchUserWithPosts(userId)


-----------------------------------
FUNCTION 1: fetchJson
-----------------------------------

fetchJson receives:

- a url

Inside the function:

1. Use fetch() to make the request.

2. Store the response in:

   response

3. If response.ok is false:

   throw a new Error with:

   "Request failed"

4. Convert the response to JSON.

5. Return the parsed data.


Important:

fetchJson should NOT use try/catch.

Let the error propagate to the function that calls it.


-----------------------------------
FUNCTION 2: fetchUserWithPosts
-----------------------------------

fetchUserWithPosts receives:

- a userId

Use these APIs:

https://jsonplaceholder.typicode.com/users/{userId}

https://jsonplaceholder.typicode.com/posts?userId={userId}


Inside the function:

1. Use try/catch.

2. Create both URLs using template literals.

3. Use Promise.all() to call fetchJson() for both URLs in parallel.

4. Store the results using array destructuring:

   user
   posts

5. Create a new object called result:

{
  user: {
    id,
    name,
    email
  },
  totalPosts: posts.length,
  posts
}

6. Print:

"USER DATA:" followed by result.


In the catch block print:

"ERROR:" followed by error.message


Important:

- Use async/await
- Create and use fetchJson()
- fetchJson() must return the parsed JSON
- fetchJson() must NOT use try/catch
- Use Promise.all()
- Use array destructuring
- Do NOT use .then()
- Do NOT use .catch()
*/

async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Request failed");
  }

  const data = await response.json();

  return data;
}

async function fetchUserWithPosts(userId) {
  try {
    const userURL = `https://jsonplaceholder.typicode.com/users/${userId}`;

    const userPostsURL = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`;

    const [user, posts] = await Promise.all([
      fetchJson(userURL),
      fetchJson(userPostsURL),
    ]);

    const result = {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      totalPosts: posts.length,
      posts,
    };

    console.log("USER DATA: ", result);
  } catch (error) {
    console.log("ERROR: ", error.message);
  }
}

fetchUserWithPosts(1);

/*
  Expected result:
  
  USER DATA: {
    user: {
      id: 1,
      name: "...",
      email: "..."
    },
    totalPosts: 10,
    posts: [
      {...},
      ...
    ]
  }
  */

/*
Explanation:

The fetchJson function is a reusable helper that receives a URL.

It sends a request using fetch():

const response = await fetch(url);

Then it checks response.ok.

If the HTTP response is unsuccessful, it throws an Error:

throw new Error("Request failed");

Because fetchJson does not use try/catch, the error is propagated
to the function that called fetchJson.

If the response is successful, response.json() converts the JSON
response into a JavaScript value.

That value is returned:

return data;


The fetchUserWithPosts function is responsible for the specific
user-and-posts logic.

It creates two URLs:

- one for the user
- one for the user's posts

Both requests are independent, so fetchJson() is called for both URLs
inside Promise.all():

const [user, posts] = await Promise.all([
  fetchJson(userURL),
  fetchJson(userPostsURL),
]);

Promise.all() runs both asynchronous operations in parallel and waits
until both have completed successfully.

Array destructuring stores the returned values directly in:

user
posts

Then a new result object is created containing selected user data,
the number of posts, and the posts array.

If either fetchJson() call throws an Error, Promise.all() rejects and
execution moves to the catch block in fetchUserWithPosts.

This separation makes the code easier to reuse and maintain because:

fetchJson()
handles generic HTTP/JSON logic.

fetchUserWithPosts()
handles application-specific logic.

Time Complexity: O(n)

The user data is constant in size, but processing and parsing the posts
depends on the number of posts returned.

Space Complexity: O(n)

The posts array requires memory proportional to the number of posts
returned by the API.
*/
