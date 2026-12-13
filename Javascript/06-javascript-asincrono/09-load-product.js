/*
Exercise 09 - loadProduct

Create a function called loadProduct that receives:

- an array of product objects
- a product id
- a success callback
- an error callback

The function must wait 1 second using setTimeout.

After 1 second:

1. Search for the product whose id matches the received id.

2. If the product exists:
   - create a NEW object containing:
     - id
     - name
     - price
     - inStock
   - inStock must be true if stock is greater than 0
   - inStock must be false if stock is 0
   - pass the new object to the success callback

3. If the product does not exist:
   - execute the error callback
   - pass the message:
     "Product not found"

The original products array and product objects must NOT be modified.
The function must NOT print anything itself.
*/

function loadProduct(products, id, onSuccess, onError) {
  setTimeout(() => {
    for (let i = 0; i < products.length; i++) {
      if (products[i].id === id) {
        const requestedProduct = {
          id: products[i].id,
          name: products[i].name,
          price: products[i].price,
          inStock: products[i].stock > 0,
        };
        return onSuccess(requestedProduct);
      }
    }
    onError("Product not found");
  }, 1000);
}

function showProduct(product) {
  console.log("PRODUCT:", product);
}

function showError(message) {
  console.log("ERROR:", message);
}

const products = [
  { id: 1, name: "Laptop", price: 1200, stock: 4 },
  { id: 2, name: "Mouse", price: 25, stock: 0 },
  { id: 3, name: "Keyboard", price: 80, stock: 7 },
];

console.log("Loading product...");

loadProduct(products, 3, showProduct, showError);

console.log("Waiting...");

/*
  Expected result:
  
  Loading product...
  Waiting...
  
  After approximately 1 second:
  
  PRODUCT: {
    id: 2,
    name: "Mouse",
    price: 25,
    inStock: false
  }
  
  
  If you test:
  
  loadProduct(products, 10, showProduct, showError);
  
  Expected result:
  
  ERROR: Product not found
  */

/*
Explanation:

The loadProduct function receives:

- an array of products
- an id
- a success callback
- an error callback

setTimeout delays the search for approximately 1 second.

Inside setTimeout, a for loop iterates through all products.

For each product, the function checks:

products[i].id === id

If a matching product is found, a new object is created containing:

- id
- name
- price
- inStock

The inStock property is calculated with:

products[i].stock > 0

This expression directly returns true or false.

The new object is then passed to the success callback:

onSuccess(requestedProduct);

The return statement immediately stops the function, so the loop does
not continue and the error callback is not executed.

If the loop finishes without finding a matching product, the error
callback is executed:

onError("Product not found");

The original products array and its objects are not modified.

Time Complexity: O(n)
In the worst case, the function must check all n products.

Space Complexity: O(1)
Only one new object with a fixed number of properties is created.
The amount of additional memory does not grow with the number of products.
*/
