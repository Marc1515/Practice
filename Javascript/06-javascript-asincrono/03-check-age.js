/*
Exercise 03 - checkAge

Create a function called checkAge that receives:

- an age
- a success callback
- an error callback

The function must wait 1 second using setTimeout.

After 1 second:

1. If the age is 18 or greater:
   - execute the success callback
   - pass the message: "Access granted"

2. If the age is less than 18:
   - execute the error callback
   - pass the message: "Access denied"

The checkAge function must NOT print anything itself.
The callbacks will be responsible for printing the messages.
*/

function checkAge(age, onSuccess, onError) {
  setTimeout(() => {
    if (age < 18) {
      onError("Access denied");
    } else {
      onSuccess("Access granted");
    }
  }, 1000);
}

function showSuccess(message) {
  console.log("SUCCESS:", message);
}

function showError(message) {
  console.log("ERROR:", message);
}

console.log("Checking age...");

checkAge(20, showSuccess, showError);

console.log("Please wait...");

/*
  Expected result:
  
  Checking age...
  Please wait...
  SUCCESS: Access granted
  
  If you test:
  
  checkAge(16, showSuccess, showError);
  
  Expected result:
  
  ERROR: Access denied
  */

/*
Explanation:

The checkAge function receives:

- an age
- a success callback
- an error callback

setTimeout delays the validation for approximately 1 second.

After the delay, the function checks the age:

if (age < 18)

If the age is less than 18, the error callback is executed:

onError("Access denied");

If the age is 18 or greater, the success callback is executed:

onSuccess("Access granted");

This means the function can decide which callback to execute depending
on the result of the condition.

In this example:

checkAge(20, showSuccess, showError);

The age is 20, so showSuccess is executed.

The execution order is:

1. "Checking age..." is printed.
2. checkAge schedules the asynchronous task.
3. "Please wait..." is printed.
4. After approximately 1 second, the age is checked.
5. The appropriate callback is executed.

Time Complexity: O(1)
The function performs a constant number of operations.

Space Complexity: O(1)
Only a constant amount of additional memory is used.
*/
