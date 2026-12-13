/*
Exercise 37 - fetchPostsWithQueryParams

Create an async function called fetchPostsByUser that receives:

- a userId
- a limit

Use this API:

https://jsonplaceholder.typicode.com/posts


Inside the function:

1. Use try/catch.

2. Create URLSearchParams containing:

{
  userId,
  _limit: limit
}

3. Create the final URL using the parameters.

It should produce something similar to:

https://jsonplaceholder.typicode.com/posts?userId=1&_limit=3

4. Use fetch() to make a GET request.

5. Store the response in:

response

6. If response.ok is false:

   throw a new Error with:

   "Failed to load posts"

7. Convert the response to JSON.

8. Store the result in:

posts

9. Create a new object called result containing:

{
  userId,
  totalPosts: posts.length,
  posts
}

10. Print:

"POSTS:" followed by result.


Important:

- Use async/await
- Use fetch()
- Use URLSearchParams
- Use a template literal for the final URL
- Use response.ok
- Use response.json()
- Use try/catch
- Do NOT use .then()
- Do NOT use .catch()
*/

async function fetchPostsByUser(userId, limit) {
  try {
    const base = "https://jsonplaceholder.typicode.com/posts";

    const params = new URLSearchParams({
      userId,
      _limit: limit,
    });

    const url = `${base}?${params.toString()}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to load posts");
    }

    const posts = await response.json();

    const data = {
      userId,
      totalPosts: posts.length,
      posts,
    };

    console.log("POSTS: ", data);
  } catch (error) {
    console.log("ERROR: ", error.message);
  }
}

fetchPostsByUser(1, 3);

/*
  Expected result:
  
  POSTS: {
    userId: 1,
    totalPosts: 3,
    posts: [
      {...},
      {...},
      {...}
    ]
  }
  */

/*
Explanation:

The fetchPostsByUser function receives:

- userId
- limit

First, a base API URL is defined.

Then URLSearchParams is used to create the query parameters:

{
  userId,
  _limit: limit
}

URLSearchParams converts these values into a query string like:

userId=1&_limit=3

The final URL is created using a template literal:

`${base}?${params.toString()}`

This produces a URL such as:

https://jsonplaceholder.typicode.com/posts?userId=1&_limit=3

The fetch() function sends a GET request to this URL.

If response.ok is false, an Error is thrown and execution moves
to the catch block.

If the request succeeds, response.json() converts the JSON response
into a JavaScript array.

A new object is then created containing:

- userId
- totalPosts
- posts

totalPosts is calculated using:

posts.length

Finally, the result is printed.

URLSearchParams is useful when building URLs with multiple query
parameters because it handles the query string creation automatically.

Time Complexity: O(n)

Parsing the response and storing the posts depends on the number
of posts returned by the API.

Space Complexity: O(n)

The posts array requires memory proportional to the number
of returned posts.
*/
