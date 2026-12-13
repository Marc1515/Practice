/*
Exercise 01 - delayedGreeting

Create a function called delayedGreeting that receives:

- a name
- a callback function

The function must wait 1 second using setTimeout.

After 1 second:
1. Create the message: "Hello, [name]!"
2. Pass that message to the callback.

The delayedGreeting function should NOT print the greeting itself.
The callback will be responsible for printing it.

Pay attention to the order in which the messages appear in the console.
*/

function delayedGreeting(name, callback) {
  setTimeout(() => {
    const message = "Hola " + name + "!";
    callback(message);
  }, 1000);
}

function showMessage(message) {
  console.log(message);
}

console.log("Start");

delayedGreeting("Marc", showMessage);

console.log("End");

/*
  Expected result:
  
  Start
  End
  Hello, Marc!
  
  ("Hello, Marc!" appears approximately 1 second later)
  */

/*
Explanation:

The delayedGreeting function receives a name and a callback function.

setTimeout schedules a function to run after approximately 1 second.
JavaScript does not stop the rest of the program while waiting.

Because of this, "Start" is printed first, then the timeout is scheduled,
then "End" is printed.

After approximately 1 second, the function inside setTimeout runs.

It creates the message:

"Hola Marc!"

Then it executes the callback and passes the message as an argument:

callback(message);

In this example, callback refers to showMessage, so this is effectively:

showMessage(message);

The important difference is:

showMessage
→ passes the function itself.

showMessage()
→ executes the function immediately.

This is the basic idea of a callback:
we pass a function to another function so it can execute it later.

Time Complexity: O(1)
The function performs a constant number of operations regardless of the input.

Space Complexity: O(1)
Only a constant amount of additional memory is used.
*/
