/*
Exercise 2 — Group Product Names by Category

Create a function called groupProductNamesByCategory that receives an array of products.

Return an object where:
- Each category becomes a key.
- The value of each category is an array containing the names
  of all products that belong to that category.

Do not modify the original array.

Example:

[
  { name: "Mouse", category: "Accessories" },
  { name: "Keyboard", category: "Accessories" },
  { name: "Monitor", category: "Displays" }
]

Should become:

{
  Accessories: ["Mouse", "Keyboard"],
  Displays: ["Monitor"]
}
*/

function groupProductNamesByCategory(products) {
  return products.reduce((acc, product) => {
    if (acc[product.category] === undefined) {
      acc[product.category] = [product.name];
    } else {
      acc[product.category].push(product.name);
    }
    return acc;
  }, {});
}

console.log(
  groupProductNamesByCategory([
    { id: 1, name: "Mouse", category: "Accessories", price: 25 },
    { id: 2, name: "Keyboard", category: "Accessories", price: 80 },
    { id: 3, name: "Monitor", category: "Displays", price: 250 },
    { id: 4, name: "Webcam", category: "Cameras", price: 60 },
    { id: 5, name: "Headphones", category: "Accessories", price: 120 },
    { id: 6, name: "TV", category: "Displays", price: 700 },
  ]),
);

/*
  Expected result:
  
  {
    Accessories: ["Mouse", "Keyboard", "Headphones"],
    Displays: ["Monitor", "TV"],
    Cameras: ["Webcam"]
  }
  */

/*   Explanation:
The function uses reduce() to group product names by category.

If the category does not exist in the accumulator, a new array is created with the current product name.

If the category already exists, the current product name is added to the existing array using push().

The accumulator is reused during each iteration, avoiding unnecessary copies.

Time Complexity: O(n)
The function iterates through the products array once, and each insertion is O(1) on average.

Space Complexity: O(n)
The result stores each product name once across all category arrays. */
