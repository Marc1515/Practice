/*
Exercise 04 - processUser

Create a function called processUser that receives:

- a user object
- a callback function

The function must wait 1 second using setTimeout.

After 1 second:

1. Create a new object with:
   - the same name
   - the same age
   - a new property called isAdult

2. isAdult must be:
   - true if age is 18 or greater
   - false if age is less than 18

3. Pass the new object to the callback.

The processUser function must NOT modify the original object.
The callback will be responsible for printing the result.
*/

function processUser(user, callback) {
  setTimeout(() => {
    user = {
      name: user.name,
      age: user.age,
      isAdult: user.age >= 18,
    };
    callback(user);
  }, 1000);
}

function showUser(user) {
  console.log(user);
}

const user = {
  name: "Marc",
  age: 20,
};

console.log("Processing user...");

processUser(user, showUser);

console.log("Waiting...");

/*
  Expected result:
  
  Processing user...
  Waiting...
  
  After approximately 1 second:
  
  {
    name: "Marc",
    age: 20,
    isAdult: true
  }
  
  Important:
  The original user object should remain unchanged.
  */

/*
Explanation:

The processUser function receives a user object and a callback function.

setTimeout delays the processing for approximately 1 second.

Inside setTimeout, a new object is created with:

- the original name
- the original age
- a new isAdult property

The isAdult value is calculated directly with:

user.age >= 18

This comparison already returns a boolean:

true  -> if the age is 18 or greater
false -> if the age is less than 18

Because a new object is assigned to the local user variable, the original
object passed to processUser is not modified.

Finally, the processed object is passed to the callback:

callback(user);

In this case, callback refers to showUser, so the new object is printed
after approximately 1 second.

Time Complexity: O(1)
The function performs a constant number of operations.

Space Complexity: O(1)
Only one new object with a fixed number of properties is created.
*/
