function fizzBuzz(number) {
  for (let i = 1; i <= number; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else {
      console.log(i);
    }
  }
}

fizzBuzz(15);

/* First, I create a `for` loop that iterates from 1 until it reaches the number received as a parameter.

On each iteration, I first check whether the current number is divisible by both 3 and 5. If it is, I print `FizzBuzz`.

Then I check whether it is divisible by 5 and print `Buzz`, and after that, whether it is divisible by 3 and print `Fizz`.

If none of these conditions are true, I print the current number.

The time complexity is O(n) because the loop runs n times.

The space complexity is O(1) because we only use a fixed amount of additional memory regardless of the input size. */
