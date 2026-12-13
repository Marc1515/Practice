/*
Exercise 19 - promiseFinally

Create a function called checkProductPromise that receives:

- a product object

The function must return a Promise.

The product object contains:

- name
- price
- stock

Inside the Promise:

1. Wait 1 second using setTimeout.

2. If stock is 0:
   - reject with:
     "Product out of stock"

3. Otherwise:
   - resolve with a NEW object:

{
  name,
  price,
  available: true
}


-----------------------------------
Promise chain
-----------------------------------

Outside the function:

1. Call checkProductPromise(product)

2. Use .then() to print:

   "SUCCESS:" followed by the product

3. Use .catch() to print:

   "ERROR:" followed by the error

4. Use .finally() to ALWAYS print:

   "Request finished"

Important:

.finally() must execute regardless of whether
the Promise was resolved or rejected.

Do NOT use async/await yet.
*/

function checkProductPromise(product) {
  const productPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      const productInfo = {
        name: product.name,
        price: product.price,
        available: true,
      };
      return product.stock === 0
        ? reject("Product out of stock")
        : resolve(productInfo);
    }, 1000);
  });

  return productPromise;
}

const product = {
  name: "Keyboard",
  price: 80,
  stock: 5,
};

console.log("Checking product...");

checkProductPromise(product)
  .then((result) => {
    console.log("SUCCESS:", result);
  })
  .catch((error) => {
    console.log("ERROR:", error);
  })
  .finally(() => {
    console.log("Request finished");
  });

/*
  Expected result with stock: 5
  
  Checking product...
  
  After approximately 1 second:
  
  SUCCESS: {
    name: "Keyboard",
    price: 80,
    available: true
  }
  
  Request finished
  
  
  If you test with:
  
  stock: 0
  
  Expected result:
  
  ERROR: Product out of stock
  Request finished
  */

/*
Explanation:

The checkProductPromise function receives a product object and returns a Promise.

Inside the Promise, setTimeout delays the operation for approximately 1 second.

A new object called productInfo is created with:

- name
- price
- available

This keeps the original product object unchanged.

The function checks:

product.stock === 0

If the product has no stock, the Promise is rejected with:

reject("Product out of stock");

Otherwise, the Promise is resolved with the new productInfo object:

resolve(productInfo);

The resolved value is handled by .then().

The rejected value is handled by .catch().

.finally() executes in both cases, regardless of whether the Promise
was resolved or rejected.

Time Complexity: O(1)
The function performs a constant number of operations.

Space Complexity: O(1)
Only one new object with a fixed number of properties is created.
*/
