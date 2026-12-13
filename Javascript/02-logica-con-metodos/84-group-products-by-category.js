/*
Exercise 84 - groupProductsByCategory

Create a function called groupProductsByCategory(products).

The function receives an array of products.

Return an object where:
- Each property is a category.
- The value of each property is an array containing the names
  of the products that belong to that category.

Do not modify the original array.

Example:

Accessories should contain:
["Mouse", "Keyboard", "Webcam"]

Displays should contain:
["Monitor", "TV"]
*/

function groupProductsByCategory(products) {
  return products.reduce((acc, product) => {
    if (acc[product.category] === undefined) {
      return {
        ...acc,
        [product.category]: [product.name],
      };
    } else {
      return {
        ...acc,
        [product.category]: [...acc[product.category], product.name],
      };
    }
  }, {});
}

console.log(
  groupProductsByCategory([
    { name: "Mouse", category: "Accessories" },
    { name: "Keyboard", category: "Accessories" },
    { name: "Monitor", category: "Displays" },
    { name: "Webcam", category: "Accessories" },
    { name: "TV", category: "Displays" },
    { name: "Phone", category: "Phones" },
  ]),
);

/*
  Expected result:
  
  {
    Accessories: ["Mouse", "Keyboard", "Webcam"],
    Displays: ["Monitor", "TV"],
    Phones: ["Phone"]
  }
  */

/*
Explanation:
The reduce() method iterates through all products and builds an object
where each property represents a category.

If the category does not exist in the accumulator yet, we create a new
property using the category name as a dynamic key and store the current
product name inside a new array.

If the category already exists, we create a new array containing all
the previously stored product names and add the current product name.

The spread operator is used to keep the operation immutable and avoid
modifying the existing arrays directly.

Time Complexity: O(n²) in the worst case
The reduce() iterates through all products, but spreading the accumulator
and the category arrays creates copies.

If many products belong to the same category, the category array keeps
growing and is copied repeatedly, which can lead to quadratic time.

Space Complexity: O(n)
The final object stores every product name once, so the amount of space
used grows with the number of products.
*/
