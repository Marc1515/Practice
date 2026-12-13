/*
Exercise 05 - filterUsers

Create a function called filterUsers that receives:

- an array of user objects
- a minimum age
- a callback function

The function must wait 1 second using setTimeout.

After 1 second:

1. Create a new array containing only the users whose age
   is greater than or equal to the minimum age.

2. Pass the new filtered array to the callback.

The filterUsers function must NOT modify the original array.
The callback will be responsible for printing the result.
*/

function filterUsers(users, minimumAge, callback) {
  setTimeout(() => {
    const adultUsers = [];
    for (let i = 0; i < users.length; i++) {
      if (users[i].age >= minimumAge) {
        adultUsers.push(users[i]);
      }
    }
    callback(adultUsers);
  }, 1000);
}

function showUsers(users) {
  console.log(users);
}

const users = [
  { name: "Marc", age: 20 },
  { name: "Anna", age: 17 },
  { name: "David", age: 25 },
  { name: "Laura", age: 16 },
];

console.log("Filtering users...");

filterUsers(users, 18, showUsers);

console.log("Waiting...");

/*
  Expected result:
  
  Filtering users...
  Waiting...
  
  After approximately 1 second:
  
  [
    { name: "Marc", age: 20 },
    { name: "David", age: 25 }
  ]
  */

/*
Explanation:

The filterUsers function receives:

- an array of users
- a minimum age
- a callback function

setTimeout delays the filtering operation for approximately 1 second.

Inside setTimeout, a new empty array called adultUsers is created.

Then, a for loop iterates through every user in the users array.

For each user, the function checks:

users[i].age >= minimumAge

If the condition is true, that user is added to the new array using push().

The original users array is not modified because the matching users are
stored in a separate array.

Finally, the filtered array is passed to the callback:

callback(adultUsers);

In this example, callback refers to showUsers, so the filtered users are
printed after approximately 1 second.

Time Complexity: O(n)
The function iterates through all n users once.

Space Complexity: O(n)
In the worst case, every user matches the condition, so the new array
can contain n elements.
*/
