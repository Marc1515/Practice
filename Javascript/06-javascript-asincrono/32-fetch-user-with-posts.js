/*
Exercise 32 - fetchUserWithPosts

Create an async function called fetchUserWithPosts that receives:

- a user id

Use these APIs:

User:
https://jsonplaceholder.typicode.com/users/{userId}

Posts:
https://jsonplaceholder.typicode.com/posts?userId={userId}


Inside the function:

1. Use try/catch.

2. Create the two URLs using template literals.

3. Use Promise.all() to execute BOTH fetch requests in parallel.

4. Use array destructuring to store the responses in:

   userResponse
   postsResponse

5. Check that BOTH responses are successful using response.ok.

6. If either response is not successful:
   throw a new Error with:

   "Failed to load user data"

7. Convert both responses to JSON.

8. Store the results in:

   user
   posts

9. Create a NEW object:

{
  user: {
    id,
    name,
    email
  },
  posts: posts,
  totalPosts: number
}

10. Print:

"USER DATA:" followed by the final object.

11. Inside catch print:

"ERROR:" followed by error.message


Important:

- Use async/await
- Use fetch()
- Use Promise.all()
- Use array destructuring
- Use template literals
- Use response.ok
- Do NOT use .then()
- Do NOT use .catch()
*/

async function fetchUserWithPosts(userId) {
  try {
    const userUrl = `https://jsonplaceholder.typicode.com/users/${userId}`;
    const postsUrl = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`;

    const [userResponse, postsResponse] = await Promise.all([
      fetch(userUrl),
      fetch(postsUrl),
    ]);

    if (!userResponse.ok || !postsResponse.ok) {
      throw new Error("Failed to load user data");
    }

    const user = await userResponse.json();
    const posts = await postsResponse.json();

    const userData = {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      posts,
      totalPosts: posts.length,
    };

    console.log("USER DATA: ", userData);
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
      name: "Leanne Graham",
      email: "Sincere@april.biz"
    },
    posts: [
      ...
    ],
    totalPosts: 10
  }
  */

/*
Explanation:

The fetchUserWithPosts function receives a userId and creates two
dynamic URLs using template literals:

- one for the user
- one for the user's posts

Both HTTP requests are independent because both URLs can be created
using the userId from the beginning.

Because of that, both fetch requests are executed in parallel using:

const [userResponse, postsResponse] = await Promise.all([
  fetch(userUrl),
  fetch(postsUrl),
]);

Promise.all() waits until both HTTP requests finish successfully.

The responses are stored using array destructuring:

userResponse
postsResponse

Then both HTTP responses are validated:

if (!userResponse.ok || !postsResponse.ok)

If either response is unsuccessful, an Error is thrown and execution
jumps to the catch block.

If both responses are successful, their JSON bodies are converted
into JavaScript values:

const user = await userResponse.json();
const posts = await postsResponse.json();

A new userData object is then created.

Only the required user properties are selected:

user: {
  id: user.id,
  name: user.name,
  email: user.email
}

The posts array is included directly, and the number of posts is
calculated with:

posts.length

Finally, the complete result is printed.

Time Complexity: O(n)

The user object requires constant work.

The posts response contains n posts, so parsing and storing the posts
depends on the number of returned posts.

Space Complexity: O(n)

The posts array contains n post objects, so the memory required grows
with the number of returned posts.
*/
