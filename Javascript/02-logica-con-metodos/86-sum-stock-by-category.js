/*
Exercise 86 - sumStockByCategory

Create a function called sumStockByCategory(products).

The function receives an array of products.

Return an object where:
- Each property is a category.
- The value of each property is the total quantity
  of all products that belong to that category.

If a category appears for the first time, initialize its value
with the quantity of the current product.

If the category already exists, add the current product quantity
to the value already stored for that category.

Do not modify the original array.
*/

function sumStockByCategory(products) {
  return products.reduce((acc, product) => {
    if (acc[product.category] === undefined) {
      return {
        ...acc,
        [product.category]: product.quantity,
      };
    } else {
      return {
        ...acc,
        [product.category]: acc[product.category] + product.quantity,
      };
    }
  }, {});
}

console.log(
  sumStockByCategory([
    { name: "Mouse", category: "Accessories", quantity: 2 },
    { name: "Keyboard", category: "Accessories", quantity: 3 },
    { name: "Monitor", category: "Displays", quantity: 4 },
    { name: "Webcam", category: "Accessories", quantity: 1 },
    { name: "TV", category: "Displays", quantity: 2 },
    { name: "Phone", category: "Phones", quantity: 5 },
  ]),
);

/*
  Expected result:
  
  {
    Accessories: 6,
    Displays: 6,
    Phones: 5
  }
  */

/*
Explanation:
The reduce() method iterates through all products and builds an object
where each property represents a category.

For each product, we use product.category as a dynamic property name.

If the category does not exist in the accumulator yet, we create it
and initialize its value with the current product quantity.

If the category already exists, we access its current value using:

acc[product.category]

and add the current product quantity to it.

The final object contains the total stock quantity for each category.

Time Complexity: O(n²) in the worst case
The reduce() iterates through all products, but spreading the accumulator
with ...acc copies its existing properties on every iteration.

If every product belongs to a different category, the accumulator keeps
growing, so repeatedly copying it can lead to quadratic time.

Space Complexity: O(n)
In the worst case, every product could belong to a different category,
so the accumulator may contain one property for every product.
*/
