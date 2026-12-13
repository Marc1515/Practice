/*
Exercise 6 — Group Products by Stock Status

Create a function called groupProductsByStockStatus that receives an array of products.

Return an object where:
- Each category becomes a key.
- Each category contains:
  - inStock: an array with the names of products whose stock is greater than 0.
  - outOfStock: an array with the names of products whose stock is 0.
  - totalUnits: the total number of stock units available in that category.

Do not modify the original array.

Example:

[
  { name: "Mouse", category: "Accessories", stock: 5 },
  { name: "Keyboard", category: "Accessories", stock: 0 },
  { name: "Monitor", category: "Displays", stock: 3 }
]

Should become:

{
  Accessories: {
    inStock: ["Mouse"],
    outOfStock: ["Keyboard"],
    totalUnits: 5
  },
  Displays: {
    inStock: ["Monitor"],
    outOfStock: [],
    totalUnits: 3
  }
}
*/

function groupProductsByStockStatus(products) {
  return products.reduce((acc, product) => {
    if (acc[product.category] === undefined) {
      acc[product.category] = {
        inStock: [],
        outOfStock: [],
        totalUnits: 0,
      };
    }

    product.stock !== 0
      ? acc[product.category].inStock.push(product.name)
      : acc[product.category].outOfStock.push(product.name);

    acc[product.category].totalUnits += product.stock;

    return acc;
  }, {});
}

console.log(
  groupProductsByStockStatus([
    { id: 1, name: "Mouse", category: "Accessories", stock: 12 },
    { id: 2, name: "Keyboard", category: "Accessories", stock: 0 },
    { id: 3, name: "Headphones", category: "Accessories", stock: 7 },

    { id: 4, name: "Monitor", category: "Displays", stock: 4 },
    { id: 5, name: "TV", category: "Displays", stock: 0 },

    { id: 6, name: "Webcam", category: "Cameras", stock: 3 },
    { id: 7, name: "Camera Pro", category: "Cameras", stock: 0 },
    { id: 8, name: "Action Camera", category: "Cameras", stock: 6 },
  ]),
);

/*
  Expected result:
  
  {
    Accessories: {
      inStock: ["Mouse", "Headphones"],
      outOfStock: ["Keyboard"],
      totalUnits: 19
    },
  
    Displays: {
      inStock: ["Monitor"],
      outOfStock: ["TV"],
      totalUnits: 4
    },
  
    Cameras: {
      inStock: ["Webcam", "Action Camera"],
      outOfStock: ["Camera Pro"],
      totalUnits: 9
    }
  }
  */

/*   Explanation:
The function uses reduce() to group products by category.

If a category does not exist yet, it initializes it with empty inStock and outOfStock arrays and totalUnits set to 0.

A ternary operator checks whether the product has stock. If it does, the product name is added to the inStock array. Otherwise, it is added to the outOfStock array.

Finally, the product stock is added to the category's totalUnits.

Time Complexity: O(n)
The function iterates through the products array once, and each object lookup and push operation is O(1) on average.

Space Complexity: O(n)
The result stores each product name once across the category arrays. */
