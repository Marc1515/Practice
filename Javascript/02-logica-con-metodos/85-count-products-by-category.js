/*
Exercise 85 - countProductsByCategory

Create a function called countProductsByCategory(products).

The function receives an array of products.

Return an object where:
- Each property is a category.
- The value of each property is the number of products
  that belong to that category.

If a category appears for the first time, initialize its value to 1.

If the category already exists, increase its current value by 1.

Do not modify the original array.
*/

function countProductsByCategory(products) {
  return products.reduce((acc, product) => {
    if (acc[product.category] === undefined) {
      return {
        ...acc,
        [product.category]: 1,
      };
    } else {
      return {
        ...acc,
        [product.category]: acc[product.category] + 1,
      };
    }
  }, {});
}

console.log(
  countProductsByCategory([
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
    Accessories: 3,
    Displays: 2,
    Phones: 1
  }
  */

/*
Explanation:
The reduce() method iterates through all products and builds an object
where each property represents a category.

For each product, we use product.category as a dynamic property name.

If the category does not exist in the accumulator yet, we create it
with an initial value of 1.

If the category already exists, we access its current value through:

acc[product.category]

and increase it by 1.

The final object contains the number of products in each category.

Time Complexity: O(n²) in the worst case
The reduce() iterates through all products, but spreading the accumulator
with ...acc copies its existing properties on every iteration.

If every product belongs to a different category, the accumulator keeps
growing and repeatedly copying it can lead to quadratic time.

Space Complexity: O(n)
In the worst case, every product could belong to a different category,
so the accumulator may contain one property for every product.
*/
