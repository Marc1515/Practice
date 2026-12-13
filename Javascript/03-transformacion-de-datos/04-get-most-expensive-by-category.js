/*
Exercise 4 — Get Most Expensive Product by Category

Create a function called getMostExpensiveByCategory that receives an array of products.

Return an object where:
- Each category becomes a key.
- The value is the complete product object with the highest price
  in that category.

Do not modify the original array.

Example:

[
  { name: "Mouse", category: "Accessories", price: 25 },
  { name: "Keyboard", category: "Accessories", price: 80 },
  { name: "Monitor", category: "Displays", price: 250 }
]

Should become:

{
  Accessories: {
    name: "Keyboard",
    category: "Accessories",
    price: 80
  },
  Displays: {
    name: "Monitor",
    category: "Displays",
    price: 250
  }
}
*/

function getMostExpensiveByCategory(products) {
  return products.reduce((acc, product) => {
    if (acc[product.category] === undefined) {
      acc[product.category] = product;
    } else {
      if (acc[product.category].price < product.price) {
        acc[product.category] = product;
      }
    }
    return acc;
  }, {});
}

console.log(
  getMostExpensiveByCategory([
    { id: 1, name: "Mouse", category: "Accessories", price: 25 },
    { id: 2, name: "Keyboard", category: "Accessories", price: 80 },
    { id: 3, name: "Monitor", category: "Displays", price: 250 },
    { id: 4, name: "Webcam", category: "Cameras", price: 60 },
    {
      id: 5,
      name: "Headphones",
      category: "Accessories",
      price: 120,
    },
    { id: 6, name: "TV", category: "Displays", price: 700 },
    { id: 7, name: "Camera Pro", category: "Cameras", price: 450 },
  ]),
);

/*
  Expected result:
  
  {
    Accessories: {
      id: 5,
      name: "Headphones",
      category: "Accessories",
      price: 120
    },
    Displays: {
      id: 6,
      name: "TV",
      category: "Displays",
      price: 700
    },
    Cameras: {
      id: 7,
      name: "Camera Pro",
      category: "Cameras",
      price: 450
    }
  }
  */

/*   Explanation:
The function uses reduce() to find the most expensive product in each category.

If a category does not exist in the accumulator, the current product is stored as the most expensive product for that category.

If the category already exists, the function compares the stored product's price with the current product's price. If the current product is more expensive, it replaces the previous one.

The complete product object is stored, so all its properties are preserved.

Time Complexity: O(n)
The function iterates through the products array once, and each lookup and assignment in the accumulator is O(1) on average.

Space Complexity: O(k)
Where k is the number of unique categories. In the worst case, if every product has a different category, the space complexity becomes O(n). */
