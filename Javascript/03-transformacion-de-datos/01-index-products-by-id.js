/*
Exercise 1 — Index Products by ID

Create a function called indexProductsById that receives an array of products.

Return an object where:
- Each product ID becomes a key.
- The value of each key is the complete product object.

Do not modify the original array.

Example:
[
  { id: 1, name: "Mouse", price: 25 },
  { id: 2, name: "Keyboard", price: 80 }
]

Should become:

{
  1: { id: 1, name: "Mouse", price: 25 },
  2: { id: 2, name: "Keyboard", price: 80 }
}
*/

function indexProductsById(products) {
  return products.reduce((acc, product) => {
    acc[product.id] = product;

    return acc;
  }, {});
}

console.log(
  indexProductsById([
    { id: 1, name: "Mouse", price: 25 },
    { id: 2, name: "Keyboard", price: 80 },
    { id: 3, name: "Monitor", price: 250 },
    { id: 4, name: "Webcam", price: 60 },
  ]),
);

/*
  Expected result:
  
  {
    1: { id: 1, name: "Mouse", price: 25 },
    2: { id: 2, name: "Keyboard", price: 80 },
    3: { id: 3, name: "Monitor", price: 250 },
    4: { id: 4, name: "Webcam", price: 60 }
  }
  */

/*   Explanation:
The function uses reduce() to transform an array of products into an object indexed by product ID.

The accumulator starts as an empty object. On each iteration, the current product ID is used as a dynamic key, and the complete product object is assigned as its value.

The same accumulator is reused during every iteration instead of creating and copying a new object.

Time Complexity: O(n)
The function iterates through the products array once, and adding a property to an object is O(1) on average.

Space Complexity: O(n)
The resulting object contains one property for each product. */
