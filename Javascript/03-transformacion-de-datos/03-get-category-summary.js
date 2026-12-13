/*
Exercise 3 — Get Category Summary

Create a function called getCategorySummary that receives an array of products.

Return an object where:
- Each category becomes a key.
- Each category contains:
  - count: number of products in that category
  - totalPrice: sum of the prices of all products in that category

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
    count: 2,
    totalPrice: 105
  },
  Displays: {
    count: 1,
    totalPrice: 250
  }
}
*/

function getCategorySummary(products) {
  return products.reduce((acc, product) => {
    if (acc[product.category] === undefined) {
      acc[product.category] = {
        count: 1,
        totalPrice: product.price,
      };
    } else {
      acc[product.category] = {
        count: acc[product.category].count + 1,
        totalPrice: acc[product.category].totalPrice + product.price,
      };
    }

    return acc;
  }, {});
}

console.log(
  getCategorySummary([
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
    Accessories: {
      count: 3,
      totalPrice: 225
    },
    Displays: {
      count: 2,
      totalPrice: 950
    },
    Cameras: {
      count: 1,
      totalPrice: 60
    }
  }
  */
