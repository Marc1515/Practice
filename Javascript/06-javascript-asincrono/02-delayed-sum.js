/*
Exercise 02 - delayedSum

Create a function called delayedSum that receives:

- two numbers
- a callback function

The function must wait 1 second using setTimeout.

After 1 second:

1. Calculate the sum of the two numbers.
2. Pass the result to the callback.

The delayedSum function must NOT print the result itself.
The callback will be responsible for printing it.

Pay attention again to the order of execution.
*/

function delayedSum(number1, number2, callback) {
  setTimeout(() => {
    const sum = number1 + number2;
    callback(sum);
  }, 1000);
}

function showResult(result) {
  console.log("Result:", result);
}

console.log("Calculating...");

delayedSum(10, 5, showResult);

console.log("Waiting...");

/*
  Expected result:
  
  Calculating...
  Waiting...
  Result: 15
  
  ("Result: 15" appears approximately 1 second later)
  */

/*
Explanation:

The delayedSum function receives two numbers and a callback function.

setTimeout schedules the code inside its callback to run after approximately
1 second.

The addition:

number1 + number2

is performed inside setTimeout, so the calculation itself happens after
the delay.

Once the sum is calculated, the result is passed to the callback:

callback(sum);

In this case, callback refers to showResult, so this is effectively:

showResult(sum);

The execution order is:

1. "Calculating..." is printed.
2. delayedSum schedules the asynchronous task.
3. "Waiting..." is printed.
4. After approximately 1 second, the sum is calculated.
5. showResult receives the result and prints it.

Time Complexity: O(1)
The function performs a constant number of operations.

Space Complexity: O(1)
Only a constant amount of additional memory is used.
*/
