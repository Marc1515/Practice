/*
Exercise 08 - processPayment

Create a function called processPayment that receives:

- a payment object
- a success callback
- an error callback

The payment object has:

- product
- price
- balance

The function must wait 1 second using setTimeout.

After 1 second:

1. Check if the balance is enough to pay the price.

2. If balance >= price:
   - create a NEW object containing:
     - product
     - price
     - remainingBalance
   - remainingBalance must be:
     balance - price
   - pass the new object to the success callback

3. If balance < price:
   - execute the error callback
   - pass the message:
     "Insufficient balance"

The original payment object must NOT be modified.

The processPayment function must NOT print anything itself.
*/

function processPayment(payment, onSuccess, onError) {
  setTimeout(() => {
    if (payment.balance < payment.price) {
      return onError("Insufficient balance");
    }

    const succesPayment = {
      product: payment.product,
      price: payment.price,
      remainingBalance: payment.balance - payment.price,
    };

    onSuccess(succesPayment);
  }, 1000);
}

function showSuccess(result) {
  console.log("PAYMENT SUCCESS:", result);
}

function showError(message) {
  console.log("PAYMENT ERROR:", message);
}

const payment = {
  product: "Keyboard",
  price: 80,
  balance: 120,
};

console.log("Processing payment...");

processPayment(payment, showSuccess, showError);

console.log("Waiting...");

/*
  Expected result:
  
  Processing payment...
  Waiting...
  
  After approximately 1 second:
  
  PAYMENT SUCCESS: {
    product: "Keyboard",
    price: 80,
    remainingBalance: 40
  }
  
  
  If you test:
  
  const payment = {
    product: "Keyboard",
    price: 80,
    balance: 50,
  };
  
  Expected result:
  
  PAYMENT ERROR: Insufficient balance
  */

/*
Explanation:

The processPayment function receives:

- a payment object
- a success callback
- an error callback

setTimeout delays the payment validation for approximately 1 second.

Inside setTimeout, the function first checks if the balance is lower than
the price:

payment.balance < payment.price

If the balance is insufficient, the error callback is executed:

onError("Insufficient balance");

The return statement stops the function immediately, so no success logic
is executed afterward.

If the balance is sufficient, a new object is created with:

- product
- price
- remainingBalance

remainingBalance is calculated as:

payment.balance - payment.price

The original payment object is not modified.

Finally, the new object is passed to the success callback:

onSuccess(successPayment);

Time Complexity: O(1)
The function performs a constant number of operations.

Space Complexity: O(1)
Only one new object with a fixed number of properties is created.
*/
